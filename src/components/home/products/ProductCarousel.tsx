"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { productLabels, type Product } from "@/content/products";
import { RoundArrowButton } from "@/components/ui/RoundArrowButton";
import { PaginationDots } from "@/components/ui/PaginationDots";
import { DragCursorArea, dragTargetClassName } from "@/components/motion/DragCursor";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ProductDetails, productAccents, productIndex } from "./ProductDetails";

/*
 * Multi-product carousel (Figma "Product carousel" desktop 227:21029,
 * "Product carousel (mobile)" 238:8623). Used when there are 2+ products.
 *
 * - Cards start at the container's right edge and run off to the left; one
 *   step moves one card (Figma: Smart Animate 0.6s ease-in-out).
 * - Desktop/tablet: drag with the mouse (a navy "اسحب" cursor follows the
 *   pointer over the cards), or use the arrows (next = left arrow in RTL).
 *   A card that sits partly outside the view tilts 4deg to the right.
 * - Mobile uses ProductAccordion instead (see ProductsSection); the mobile
 *   swipe styles here still apply if the carousel is ever shown below 768px.
 * - Dots show each scroll position; the counter shows the current card
 *   ("01 / 04"), reaching the last number at the end.
 * - Each card links to its product page; a drag never counts as a click.
 * - When every card fits in view (e.g. two products on desktop) there is
 *   nothing to scroll: the controls and the drag cursor are hidden.
 */

const STEP_DURATION_MS = 600;
const DRAG_CLICK_THRESHOLD = 6;

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const pad = (n: number) => String(n).padStart(2, "0");

type Metrics = { step: number; max: number; direction: 1 | -1 };

/** Scroll positions: one per card step; a leftover under a quarter card (e.g.
 * a scrollbar's width) doesn't count as an extra position. */
function positionCount(m: Metrics) {
  if (m.max <= 1) return 1;
  return Math.max(1, Math.ceil(m.max / m.step - 0.25)) + 1;
}

export function ProductCarousel({ products }: { products: Product[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const frame = useRef(0);
  const drag = useRef<{ x: number; scroll: number; moved: boolean; startPos: number } | null>(null);
  const suppressClick = useRef(false);

  const [positions, setPositions] = useState(products.length);
  const [current, setCurrent] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [tilts, setTilts] = useState<number[]>(() => products.map(() => 0));

  const metrics = useCallback((): Metrics | null => {
    const list = listRef.current;
    const first = list?.children[0] as HTMLElement | undefined;
    const second = list?.children[1] as HTMLElement | undefined;
    if (!list || !first) return null;
    const step = second ? Math.abs(second.offsetLeft - first.offsetLeft) : first.offsetWidth;
    const direction = getComputedStyle(list).direction === "rtl" ? -1 : 1;
    return { step, max: Math.max(0, list.scrollWidth - list.clientWidth), direction };
  }, []);

  /** Recompute position, dots, counter and card tilt from the scroll offset. */
  const measure = useCallback(() => {
    const list = listRef.current;
    const m = metrics();
    if (!list || !m) return;
    const offset = Math.abs(list.scrollLeft);
    const count = positionCount(m);
    setPositions(count);
    setCurrent(Math.min(count - 1, Math.round(offset / m.step)));
    setAtEnd(m.max > 1 && offset >= m.max - 2);

    // Tilt cards that sit partly outside the view (desktop/tablet only).
    const tiltOn = window.matchMedia("(width >= 48rem)").matches;
    const box = list.getBoundingClientRect();
    setTilts(
      Array.from(list.children).map((child) => {
        if (!tiltOn) return 0;
        const r = (child as HTMLElement).getBoundingClientRect();
        // Cut off on either side: lean right (clockwise). Client request; in
        // Figma's End state the right-hand card leaned left.
        if (r.left < box.left - 1 && r.right > box.left) return 4;
        if (r.right > box.right + 1 && r.left < box.right) return 4;
        return 0;
      }),
    );
  }, [metrics]);

  const cancelAnimation = () => {
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = 0;
  };

  /** Eased move to a scroll position (Figma: 0.6s ease-in-out). */
  const goTo = useCallback(
    (position: number) => {
      const list = listRef.current;
      const m = metrics();
      if (!list || !m) return;
      cancelAnimation();
      const last = positionCount(m) - 1;
      const clamped = Math.min(last, Math.max(0, position));
      // The last position always lands exactly at the end of the track.
      const target = m.direction * (clamped === last ? m.max : Math.min(m.max, clamped * m.step));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        list.scrollLeft = target;
        return;
      }
      const from = list.scrollLeft;
      const start = performance.now();
      list.style.scrollSnapType = "none";
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / STEP_DURATION_MS);
        list.scrollLeft = from + (target - from) * easeInOut(t);
        if (t < 1) frame.current = requestAnimationFrame(tick);
        else {
          frame.current = 0;
          list.style.removeProperty("scroll-snap-type");
        }
      };
      frame.current = requestAnimationFrame(tick);
    },
    [metrics],
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const schedule = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          measure();
        });
    };
    measure();
    list.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(schedule);
    return () => {
      list.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
      cancelAnimation();
    };
  }, [measure]);

  /* ---- Mouse drag (touch uses native scrolling) ---- */

  const onPointerDown = (event: ReactPointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const list = listRef.current;
    const m = metrics();
    if (!list || !m) return;
    cancelAnimation();
    drag.current = {
      x: event.clientX,
      scroll: list.scrollLeft,
      moved: false,
      startPos: Math.round(Math.abs(list.scrollLeft) / m.step),
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    const list = listRef.current;
    if (!state || !list) return;
    const dx = event.clientX - state.x;
    if (!state.moved && Math.abs(dx) > DRAG_CLICK_THRESHOLD) {
      state.moved = true;
      list.setPointerCapture(event.pointerId);
    }
    if (state.moved) list.scrollLeft = state.scroll - dx;
  };

  const endDrag = (event: ReactPointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    const list = listRef.current;
    drag.current = null;
    if (!state || !list) return;
    if (list.hasPointerCapture(event.pointerId)) list.releasePointerCapture(event.pointerId);
    if (!state.moved) return;
    suppressClick.current = true;
    const m = metrics();
    if (!m) return;
    // Settle on the nearest card, leaning towards the drag direction.
    const travelled = (Math.abs(list.scrollLeft) - Math.abs(state.scroll)) / m.step;
    const lean = Math.abs(travelled) > 0.2 ? Math.sign(travelled) * Math.max(1, Math.round(Math.abs(travelled))) : 0;
    goTo(state.startPos + lean);
  };

  const onClickCapture = (event: React.MouseEvent) => {
    if (suppressClick.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick.current = false;
    }
  };

  const lastPosition = positions - 1;
  const activeDot = atEnd ? lastPosition : current;
  const counter = atEnd ? products.length : Math.min(products.length, current + 1);
  /** False when every card fits in view: nothing to drag or page through. */
  const scrollable = positions > 1;

  return (
    <RevealGroup className="flex flex-col gap-xl md:gap-2xl">
      <div data-reveal="" style={revealOrder(2)}>
        <DragCursorArea label={productLabels.drag}>
        <ul
          ref={listRef}
          aria-label={productLabels.carousel}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          data-drag-target={scrollable ? "" : undefined}
          onClickCapture={onClickCapture}
          className={
            "flex snap-x snap-mandatory gap-sm overflow-x-auto overscroll-x-contain px-lg py-lg -my-lg select-none [scroll-padding-inline:var(--spacing-lg)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
            "md:snap-none md:gap-xl md:px-(--layout-margin) md:[scroll-padding-inline:var(--layout-margin)] " +
            (scrollable ? dragTargetClassName : "")
          }
        >
          {products.map((product, index) => (
            <li
              key={product.slug}
              style={{ rotate: `${tilts[index] ?? 0}deg` }}
              className="w-[318px] shrink-0 snap-start transition-[rotate] duration-600 ease-in-out motion-reduce:transition-none md:w-[400px]"
            >
              <ProductCard product={product} index={index} />
            </li>
          ))}
        </ul>

        </DragCursorArea>
      </div>

      {/* Controls: position and counter on the right, arrows on the left (desktop/tablet).
          Removed when every card fits in view. */}
      <div
        data-reveal=""
        style={revealOrder(3)}
        className={
          "layout-container flex items-center justify-center max-md:px-lg md:justify-between " +
          (scrollable ? "" : "hidden")
        }
      >
        <div className="flex items-center gap-md">
          <p className="type-body-md-semibold text-text-secondary" aria-live="polite">
            <span dir="ltr">
              {pad(counter)} / {pad(products.length)}
            </span>
          </p>
          <PaginationDots
            count={positions}
            active={activeDot}
            onSelect={goTo}
            label={productLabels.position}
            activeWidth="w-6 md:w-8"
          />
        </div>

        <div className="hidden items-center gap-sm md:flex">
          <RoundArrowButton
            direction="previous"
            label={productLabels.previous}
            disabled={activeDot === 0}
            onClick={() => goTo(activeDot - 1)}
          />
          <RoundArrowButton
            direction="next"
            label={productLabels.next}
            disabled={atEnd || positions <= 1}
            onClick={() => goTo(activeDot + 1)}
          />
        </div>
      </div>
    </RevealGroup>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <Link
      href={product.href}
      draggable={false}
      aria-labelledby={`carousel-product-${product.slug}`}
      className={
        "flex h-[518px] flex-col gap-sm rounded-3xl p-md focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] md:h-auto md:gap-md md:p-lg " +
        productAccents[product.accent]
      }
    >
      <h3 id={`carousel-product-${product.slug}`} className="flex items-start gap-xs">
        <span className="type-body-sm-medium text-text-brand">{productIndex(index)}</span>
        <span dir="ltr" className="type-display-xs-bold text-text-primary">
          {product.name}
        </span>
      </h3>
      <ProductDetails product={product} layout="responsive" className="flex-1" />
    </Link>
  );
}
