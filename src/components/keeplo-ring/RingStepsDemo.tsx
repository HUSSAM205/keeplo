"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from "react";
import { ringHowItWorksLabels, stepNumber, type RingHowItWorksTab } from "@/content/keeplo-ring";
import { RingDevice } from "./RingDevice";

/*
 * "كيف يشتغل" demo (Figma "Ring / How it works demo" desktop, "Ring / How it
 * works · Mobile"), following the motion annotations 377:19737 (desktop) and
 * 377:19794 (mobile):
 *
 * - The demo pins below the navbar and stays for about half a screen of
 *   scrolling per step; scrolling moves through steps 01 → 04 (back up
 *   reverses), then it releases. The scroll position is the single source of
 *   truth: tabs, step clicks and drags move the page to that step's range, so
 *   scrolling always carries on from the step on screen.
 * - Desktop: the open step's title grows and its text slides down and fades
 *   in (300ms); the connector line follows the open step; the device's clip
 *   cross-fades (250ms).
 * - Mobile: one step card with progress bars and counter; the card and device
 *   can be dragged sideways (1:1); left → right shows the next step. Past a
 *   third of the width or a quick flick it settles there, otherwise it springs
 *   back. Mostly vertical swipes still scroll the page.
 * - Tabs start again at step 01. Reduced motion: same behaviour, no slides or fades.
 */

const STEP_COUNT = 4;

/* Blob (Figma "Blob", gold-100) behind the device. */
const BLOB_PATH =
  "M265.905 7.17093C303.6 -9.00106 330.012 2.18189 345.143 40.7198C360.273 79.2576 375.562 111.436 391.01 137.255C406.458 163.073 417.571 192.465 424.348 225.43C431.126 258.394 431.718 295.103 426.124 335.555C420.53 376.007 399.882 407.027 364.18 428.613C328.478 450.199 290.589 460.231 250.512 458.708C210.436 457.185 178.665 440.525 155.201 408.729C131.736 376.932 104.363 353.335 73.082 337.936C41.8012 322.538 20.264 297.468 8.47048 262.728C-3.32304 227.987 -2.80165 193.228 10.0347 158.452C22.871 123.676 39.5106 89.6675 59.9534 56.4278C80.3963 23.188 110.408 10.7116 149.99 18.9985C189.571 27.2855 228.209 23.3429 265.905 7.17093Z";

function Blob({ style }: { style: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 430 459"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={style}
      className="pointer-events-none absolute -z-10 transition-[left,top,width,height] duration-300 ease-out motion-reduce:transition-none"
    >
      <path d={BLOB_PATH} fill="var(--gold-100)" />
    </svg>
  );
}

/* Device sizes (Figma desktop, px) and the blob box around each device, in
 * the same units relative to the device's top-left corner. Everything is
 * multiplied by the device scale. */
const DEVICE = {
  phone: { width: 300, height: 631 },
  tablet: { width: 480, height: 420 },
};
const desktopBlob = {
  phone: { x: -98, y: 126, width: 464, height: 492 },
  tablet: { x: -79, y: -77, width: 620, height: 596 },
};
const mobileBlob = {
  phone: { x: -98, y: 126, width: 464, height: 492 },
  tablet: { x: -79, y: -78, width: 517, height: 496 },
};

function blobStyle(box: (typeof desktopBlob)["phone"], scale: number): CSSProperties {
  return { left: box.x * scale, top: box.y * scale, width: box.width * scale, height: box.height * scale };
}

/*
 * The device must stay fully visible while the demo is pinned, on every screen
 * size: it is scaled down to the height left between the pinned top (below the
 * navbar) and the fixed Ring nav at the bottom, minus what sits above it.
 */
const PIN = {
  // Sticky top: below the navbar (mobile bar / desktop bar from lg).
  top: { mobile: 88, desktop: 104 },
  // Fixed Ring nav at the bottom (mobile bar 77px, desktop pill 62px + 24px) plus 16px.
  bottom: { mobile: 93, desktop: 102 },
};

type Room = {
  /** Height (px) left for the device while pinned. */
  height: number;
  /** Width (px) of the area the device sits in. */
  width: number;
  /** lg and up (desktop navbar and Ring pill). */
  wide: boolean;
};

/**
 * Room left for the device while pinned; null before the first measure.
 * `getAbove(wide)` returns the height of what sits above the device in the
 * pinned block; `observe` are the elements whose size changes that.
 */
function useDeviceRoom(
  observe: RefObject<HTMLElement | null>[],
  getAbove: (wide: boolean) => number,
  widthRef: RefObject<HTMLElement | null>,
) {
  const [room, setRoom] = useState<Room | null>(null);

  useEffect(() => {
    const wideQuery = window.matchMedia("(min-width: 64rem)");
    const measure = () => {
      const wide = wideQuery.matches;
      const key = wide ? "desktop" : "mobile";
      setRoom({
        height: window.innerHeight - PIN.top[key] - PIN.bottom[key] - getAbove(wide),
        width: widthRef.current?.offsetWidth ?? window.innerWidth,
        wide,
      });
    };
    const frame = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    for (const ref of [...observe, widthRef]) if (ref.current) observer.observe(ref.current);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [observe, getAbove, widthRef]);

  return room;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/* ----------------------------------------------------------------------------
 * Scroll-driven step
 * ------------------------------------------------------------------------- */

function useScrollSteps() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  /** Scroll range while pinned, and how far into it the page is. */
  const measure = useCallback(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    if (!wrapper || !sticky) return null;
    const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
    const range = wrapper.offsetHeight - sticky.offsetHeight;
    const progress = stickyTop - wrapper.getBoundingClientRect().top;
    return { range, progress, start: window.scrollY - progress };
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = measure();
      if (!m || m.range <= 0) return;
      const index = Math.floor((m.progress / m.range) * STEP_COUNT);
      setStep(Math.min(STEP_COUNT - 1, Math.max(0, index)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [measure]);

  /** Moves the page to the start of a step's range (the demo stays pinned, so it looks still). */
  const goTo = useCallback(
    (index: number, onlyWhilePinned = false) => {
      const m = measure();
      if (!m) return;
      if (onlyWhilePinned && (m.progress < 0 || m.progress > m.range)) {
        if (m.progress < 0) setStep(index);
        return;
      }
      const top = m.start + (m.range / STEP_COUNT) * index + 1;
      window.scrollTo({ top, behavior: "instant" });
      setStep(index);
    },
    [measure],
  );

  return { wrapperRef, stickyRef, step, goTo };
}

/* ----------------------------------------------------------------------------
 * Demo
 * ------------------------------------------------------------------------- */

export function RingStepsDemo({ tabs }: { tabs: RingHowItWorksTab[] }) {
  const [tabIndex, setTabIndex] = useState(0);
  const { wrapperRef, stickyRef, step, goTo } = useScrollSteps();

  const selectTab = (index: number) => {
    if (index === tabIndex) return;
    setTabIndex(index);
    goTo(0, true);
  };

  return (
    // Pinned for 4 × half a screen: the spacer after the sticky demo is that scroll distance.
    <div ref={wrapperRef} className="relative w-full">
      <div ref={stickyRef} className="sticky top-[88px] lg:top-[104px]">
        <DesktopDemo tabs={tabs} tabIndex={tabIndex} step={step} onTab={selectTab} onStep={(i) => goTo(i)} />
        <MobileDemo tabs={tabs} tabIndex={tabIndex} step={step} onTab={selectTab} onStep={(i) => goTo(i)} />
      </div>
      <div aria-hidden="true" className="h-[200svh]" />
    </div>
  );
}

type DemoProps = {
  tabs: RingHowItWorksTab[];
  tabIndex: number;
  step: number;
  onTab: (index: number) => void;
  onStep: (index: number) => void;
};

/** Arrow keys move between the two tabs (RTL: left is next). */
function tabKeys(event: KeyboardEvent, tabIndex: number, count: number, onTab: (index: number) => void) {
  const delta = event.key === "ArrowLeft" ? 1 : event.key === "ArrowRight" ? -1 : 0;
  if (!delta) return;
  event.preventDefault();
  const next = (tabIndex + delta + count) % count;
  onTab(next);
  (event.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
}

/** Segmented tabs ("Ring / Segment"), on every width (client decision, 2026-11-17). */
function SegmentTabs({
  tabs,
  tabIndex,
  onTab,
  idPrefix,
  panelId,
}: Pick<DemoProps, "tabs" | "tabIndex" | "onTab"> & { idPrefix: string; panelId: string }) {
  return (
    <div role="tablist" aria-label={ringHowItWorksLabels.tabs} className="flex gap-2xs rounded-full bg-surface-secondary p-2xs">
      {tabs.map((t, index) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          id={`${idPrefix}-${t.id}`}
          aria-selected={index === tabIndex}
          aria-controls={panelId}
          tabIndex={index === tabIndex ? 0 : -1}
          onClick={() => onTab(index)}
          onKeyDown={(event) => tabKeys(event, tabIndex, tabs.length, onTab)}
          className={
            "h-10 rounded-full px-xl type-body-md-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] " +
            (index === tabIndex ? "bg-navy-800 text-text-inverse" : "bg-ring-surface-card text-text-secondary hover:text-text-primary")
          }
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Desktop (xl and up)
 * ------------------------------------------------------------------------- */

/* Tabs (48px) and the 40px gap under them. */
const DESKTOP_TABS = 88;
/* The steps start just below the top of the device (client request: higher than Figma's 40px). */
const DESKTOP_STEPS_OFFSET = 8;
/* Tablet: larger than Figma's 480×420 (client request) so every step's line reaches it;
 * capped where it would run into the steps column. */
const DESKTOP_TABLET_MAX = 1.175;
/* Phone: larger than Figma's 300px wide (client request). It starts level with the
 * tabs (they sit centred, clear of it), so it also gets the tabs' height. */
const DESKTOP_PHONE_MAX = 1.15;

const desktopAbove = () => DESKTOP_TABS;

function DesktopDemo({ tabs, tabIndex, step, onTab, onStep }: DemoProps) {
  const tab = tabs[tabIndex];
  const demoRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const deviceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [connector, setConnector] = useState<{ left: number; top: number; width: number } | null>(null);
  const [stepsHeight, setStepsHeight] = useState(480);
  const [observed] = useState(() => [tabsRef]);

  // Devices at full size when the screen is tall enough, smaller otherwise.
  const room = useDeviceRoom(observed, desktopAbove, demoRef);
  const scales = {
    phone: room ? clamp((room.height + DESKTOP_TABS) / DEVICE.phone.height, 0.4, DESKTOP_PHONE_MAX) : 1,
    tablet: room ? clamp(room.height / DEVICE.tablet.height, 0.4, DESKTOP_TABLET_MAX) : 1,
  };
  const deviceHeight = Math.max(DEVICE.phone.height * scales.phone - DESKTOP_TABS, DEVICE.tablet.height * scales.tablet);
  // The four steps also shrink a little when they wouldn't fit above the Ring nav.
  const stepsScale = room ? clamp((room.height - DESKTOP_STEPS_OFFSET) / stepsHeight, 0.6, 1) : 1;

  useEffect(() => {
    const steps = stepsRef.current;
    if (!steps) return;
    const observer = new ResizeObserver(() => setStepsHeight(steps.offsetHeight));
    observer.observe(steps);
    return () => observer.disconnect();
  }, []);

  // The connector runs from the device's edge to 24px before the open step's
  // title. It follows the layout while titles grow and shrink, so it is
  // measured for a moment after each change, frame by frame.
  useLayoutEffect(() => {
    const measure = () => {
      const demo = demoRef.current;
      const device = deviceRefs.current[tabIndex];
      const title = titleRefs.current[step];
      if (!demo || !device || !title) return;
      const d = demo.getBoundingClientRect();
      const dev = device.getBoundingClientRect();
      const t = title.getBoundingClientRect();
      const left = dev.right - d.left - 6;
      setConnector({ left, top: t.top - d.top + t.height / 2 - 6, width: Math.max(0, t.left - d.left - 24 - left) });
    };
    let frame = requestAnimationFrame(function loop(start: number) {
      measure();
      frame = requestAnimationFrame((now) => (now - start < 400 ? loop(start) : measure()));
    });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [step, tabIndex, scales.phone, scales.tablet, stepsScale]);

  return (
    <div className="hidden w-full xl:block">
      <div
        ref={demoRef}
        style={{ height: DESKTOP_TABS + Math.max(deviceHeight, DESKTOP_STEPS_OFFSET + stepsHeight * stepsScale) }}
        className="relative isolate mx-auto w-full max-w-[1248px]"
      >
        <div ref={tabsRef} className="absolute inset-x-0 top-0 flex justify-center">
          <SegmentTabs tabs={tabs} tabIndex={tabIndex} onTab={onTab} idPrefix="ring-hiw-tab" panelId="ring-hiw-panel" />
        </div>

        {/* Devices: phone (customer) and tablet (business), cross-fading on tab change. */}
        <div style={{ top: DESKTOP_TABS }} className="absolute left-0 w-[548px]">
          {tabs.map((t, index) => (
            <div
              key={t.id}
              ref={(element) => {
                deviceRefs.current[index] = element;
              }}
              // Figma: phone 70px from the side, tablet 12px. The tablet is level with the
              // first step; the phone starts level with the tabs (see DESKTOP_PHONE_MAX).
              style={{
                left: t.device === "phone" ? 70 : 12,
                top: t.device === "phone" ? -DESKTOP_TABS : 0,
                ["--device-scale" as string]: scales[t.device],
              }}
              className="absolute isolate"
            >
              {index === tabIndex && <Blob style={blobStyle(desktopBlob[t.device], scales[t.device])} />}
              <RingDevice tab={t} activeStep={step} visible={index === tabIndex} />
            </div>
          ))}
        </div>

        {/* Connector: 1.5px navy line with a 10px dot at the device end. */}
        {connector && (
          <span
            aria-hidden="true"
            style={{ left: connector.left, top: connector.top, width: connector.width }}
            className="pointer-events-none absolute flex h-3 items-center"
          >
            <span className="size-2.5 shrink-0 rounded-full bg-navy-800" />
            <span className="h-[1.5px] flex-1 bg-navy-800" />
          </span>
        )}

        {/* Steps, at the start (right) of the demo. */}
        <ol
          ref={stepsRef}
          id="ring-hiw-panel"
          role="tabpanel"
          aria-labelledby={`ring-hiw-tab-${tab.id}`}
          aria-label={ringHowItWorksLabels.steps}
          style={{ top: DESKTOP_TABS + DESKTOP_STEPS_OFFSET, scale: stepsScale }}
          className="absolute right-0 flex w-[min(700px,calc(100%-548px))] origin-top-right flex-col gap-[27px]"
        >
          {tab.steps.map((s, index) => {
            const open = index === step;
            return (
              <li key={`${tab.id}-${s.title}`}>
                <button
                  type="button"
                  aria-current={open ? "step" : undefined}
                  onClick={() => onStep(index)}
                  className="group flex w-full flex-col items-start rounded-md text-start focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]"
                >
                  <span
                    className={`type-body-sm-semibold transition-colors duration-300 ease-out ${open ? "text-text-primary" : "text-text-tertiary"}`}
                  >
                    {stepNumber(index)}
                  </span>
                  <span
                    className={
                      "mt-[2px] transition-[font-size,line-height,color] duration-300 ease-out motion-reduce:transition-none " +
                      (open ? "type-display-lg-bold text-text-primary" : "type-display-sm-bold text-text-tertiary group-hover:text-text-secondary")
                    }
                  >
                    <span
                      ref={(element) => {
                        titleRefs.current[index] = element;
                      }}
                    >
                      {s.title}
                    </span>
                  </span>
                  {/* Text: slides down and fades in when the step opens. */}
                  <span
                    className={
                      "grid transition-[grid-template-rows,opacity,translate] duration-300 ease-out motion-reduce:transition-none " +
                      (open ? "grid-rows-[1fr] translate-y-0 opacity-100" : "grid-rows-[0fr] -translate-y-2 opacity-0")
                    }
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-sm type-body-lg-regular text-text-secondary">{s.description}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Mobile and tablet (below xl)
 * ------------------------------------------------------------------------- */

/*
 * Largest device scale per width (client request: a little bigger than the
 * Figma mobile 0.6 / 0.72). Tablets, and from lg (1024–1279px, where the card
 * sits beside the device and the device gets the full height), can be bigger still.
 */
const MOBILE_MAX = {
  narrow: { phone: 0.85, tablet: 0.8 },
  wide: { phone: 1, tablet: 1 },
};
/* Gap above the stage (24px) and the stage's own top and bottom padding (8px each). */
const MOBILE_STAGE_PADDING = 8;
const MOBILE_STAGE_SPACE = 24 + MOBILE_STAGE_PADDING * 2;
/* How far (device units) the blob reaches above the device: the tablet's blob
 * starts 78 above it. The stage reserves this room so the blob stays behind the
 * device and never runs into the step card above it. */
const MOBILE_BLOB_OVERHANG = {
  phone: Math.max(0, -mobileBlob.phone.y),
  tablet: Math.max(0, -mobileBlob.tablet.y),
};

function MobileDemo({ tabs, tabIndex, step, onTab, onStep }: DemoProps) {
  const tab = tabs[tabIndex];
  const s = tab.steps[step];
  const areaRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [observed] = useState(() => [tabsRef, cardRef]);
  // Above the device: the tabs, and below lg also the step card (beside it from lg).
  const getAbove = useCallback(
    (wide: boolean) =>
      (tabsRef.current?.offsetHeight ?? 0) + MOBILE_STAGE_SPACE + (wide ? 0 : (cardRef.current?.offsetHeight ?? 0) + 24),
    [],
  );
  const room = useDeviceRoom(observed, getAbove, stageRef);
  const drag = useRef<{ x: number; y: number; t: number; active: boolean; id: number } | null>(null);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  // Direction the new step comes in from: next from the left, previous from the right.
  const [enterFrom, setEnterFrom] = useState<"left" | "right">("left");
  const [shownStep, setShownStep] = useState(step);
  if (step !== shownStep) {
    setShownStep(step);
    setEnterFrom(step > shownStep ? "left" : "right");
  }

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, t: event.timeStamp, active: false, id: event.pointerId };
  };

  const onPointerMove = (event: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (!d.active) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        drag.current = null; // A vertical swipe: let the page scroll.
        return;
      }
      if (Math.abs(dx) < 8) return;
      d.active = true;
      setDragging(true);
      try {
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      } catch {
        // The pointer already ended; the drag still works without capture.
      }
    }
    // Follows the finger 1:1, with resistance when there is no step that way.
    const blocked = (dx > 0 && step === STEP_COUNT - 1) || (dx < 0 && step === 0);
    setOffset(blocked ? dx * 0.3 : dx);
  };

  const endDrag = (event: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.active) return;
    setDragging(false);
    const dx = event.clientX - d.x;
    const width = areaRef.current?.offsetWidth ?? 1;
    const velocity = dx / Math.max(1, event.timeStamp - d.t);
    const target = Math.abs(dx) > width / 3 || Math.abs(velocity) > 0.5 ? step + Math.sign(dx) : step;
    setOffset(0);
    if (target !== step && target >= 0 && target < STEP_COUNT) onStep(target);
  };

  // Tablets (a stage 500px or wider) and the lg side-by-side layout use the larger sizes.
  const max = MOBILE_MAX[room && (room.wide || room.width >= 500) ? "wide" : "narrow"];
  // The device and the blob's overhang above it both fit in the room left.
  const fit = (device: "phone" | "tablet") =>
    room
      ? clamp(
          Math.min(
            room.height / DEVICE[device].height,
            (room.height + MOBILE_STAGE_PADDING) / (DEVICE[device].height + MOBILE_BLOB_OVERHANG[device]),
            (room.width - 16) / DEVICE[device].width,
          ),
          0.2,
          max[device],
        )
      : max[device];
  const scales = { phone: fit("phone"), tablet: fit("tablet") };
  const stageTop = Math.max(MOBILE_STAGE_PADDING, MOBILE_BLOB_OVERHANG[tab.device] * scales[tab.device]);
  const stageHeight = DEVICE[tab.device].height * scales[tab.device] + stageTop + MOBILE_STAGE_PADDING;

  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-col items-center lg:max-w-[960px] xl:hidden">
      <div
        ref={areaRef}
        id="ring-hiw-mpanel"
        role="tabpanel"
        aria-labelledby={`ring-hiw-mtab-${tab.id}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="flex w-full touch-pan-y flex-col gap-xl select-none"
      >
        <div ref={tabsRef} className="flex justify-center">
          <SegmentTabs tabs={tabs} tabIndex={tabIndex} onTab={onTab} idPrefix="ring-hiw-mtab" panelId="ring-hiw-mpanel" />
        </div>

        {/* All steps for screen readers; the card shows the open one. */}
        <ol className="sr-only">
          {tab.steps.map((item, index) => (
            <li key={item.title} aria-current={index === step ? "step" : undefined}>
              <h3>{`${stepNumber(index)} ${item.title}`}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>

        {/* Card above the device; from lg, card at the start (right) and device beside it. */}
        <div className="flex w-full flex-col gap-xl lg:flex-row lg:items-center lg:gap-2xl">
          {/* Progress: four bars filling from the start (right) up to the current step. */}
          <div ref={cardRef} aria-hidden="true" className="flex w-full flex-col gap-sm lg:flex-1">
            <div className="flex gap-xs">
              {tab.steps.map((item, index) => (
                <span
                  key={item.title}
                  className={`h-1 flex-1 rounded-full transition-colors duration-300 ease-out ${index <= step ? "bg-brand-secondary" : "bg-border-default"}`}
                />
              ))}
            </div>

            <div
              style={{ translate: `${offset}px 0` }}
              className={dragging ? "" : "transition-[translate] duration-300 ease-out motion-reduce:transition-none"}
            >
              <div key={`${tab.id}-${step}`} className={`ring-step-enter ring-step-enter-${enterFrom} flex flex-col gap-sm`}>
                <p className="type-body-sm-semibold text-brand-secondary">
                  <bdi dir="ltr">{`${stepNumber(step)} / ${stepNumber(STEP_COUNT - 1)}`}</bdi>
                </p>
                <p className="type-display-xs-bold text-text-primary">{s.title}</p>
                <p className="type-body-md-regular text-text-secondary">{s.description}</p>
              </div>
            </div>
          </div>

          {/* Stage: blob and device, centred; the device moves with the card while dragging. */}
          <div ref={stageRef} aria-hidden="true" style={{ height: stageHeight }} className="relative w-full lg:flex-1">
            <div
              style={{ translate: `${offset}px 0`, paddingTop: stageTop, paddingBottom: MOBILE_STAGE_PADDING }}
              className={`absolute inset-0 grid place-items-center ${dragging ? "" : "transition-[translate] duration-300 ease-out motion-reduce:transition-none"}`}
            >
              {tabs.map((t, index) => (
                <div
                  key={t.id}
                  style={{ ["--device-scale" as string]: scales[t.device] }}
                  className="relative isolate col-start-1 row-start-1"
                >
                  {index === tabIndex && <Blob style={blobStyle(mobileBlob[t.device], scales[t.device])} />}
                  <RingDevice tab={t} activeStep={step} visible={index === tabIndex} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
