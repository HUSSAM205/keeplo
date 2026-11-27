"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

/*
 * Navy "اسحب" (drag) cursor that follows the mouse over draggable content
 * (Figma "Drag cursor" on the Products carousel and the question deck).
 *
 * Wrap the draggable area in <DragCursorArea>; the cursor shows while the
 * mouse is over any descendant marked `data-drag-target` (give those
 * `dragTargetClassName` to hide the native cursor), and shrinks while pressed.
 * Mouse / fine pointers only; never on touch.
 */

export const dragTargetClassName = "pointer-fine:cursor-none";

export function DragCursorArea({
  children,
  label,
  size = "lg",
  className = "",
}: {
  children: ReactNode;
  label: string;
  /** "lg" 108px (Products carousel), "md" 88px (question deck). */
  size?: "md" | "lg";
  className?: string;
}) {
  const areaRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const onTarget = (event: ReactPointerEvent) =>
    event.pointerType === "mouse" && !!(event.target as Element).closest?.("[data-drag-target]");

  const onPointerMove = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const area = areaRef.current;
    const follower = followerRef.current;
    if (area && follower) {
      const box = area.getBoundingClientRect();
      follower.style.translate = `${event.clientX - box.left}px ${event.clientY - box.top}px`;
    }
    // While pressed the pointer may be captured elsewhere; keep it shown.
    if (!pressed) setVisible(onTarget(event));
  };

  return (
    <div
      ref={areaRef}
      onPointerMoveCapture={onPointerMove}
      onPointerDownCapture={(e) => onTarget(e) && setPressed(true)}
      onPointerUpCapture={() => setPressed(false)}
      onPointerCancelCapture={() => setPressed(false)}
      onPointerLeave={() => {
        setVisible(false);
        setPressed(false);
      }}
      className={`relative ${className}`}
    >
      {children}
      <div
        ref={followerRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 hidden pointer-fine:block"
      >
        <div
          className={
            "flex -translate-1/2 flex-col items-center justify-center gap-2xs rounded-full bg-surface-brand text-text-inverse transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none " +
            (size === "lg" ? "size-[108px] " : "size-[88px] ") +
            (visible ? (pressed ? "scale-90 opacity-100" : "scale-100 opacity-100") : "scale-50 opacity-0")
          }
        >
          <svg viewBox="0 0 34 14" className="h-[14px] w-[34px]" aria-hidden="true">
            <path
              d="M7 1 1 7M1 7l6 6M1 7h32M27 1l6 6M33 7l-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className={size === "lg" ? "type-body-md-semibold" : "type-body-sm-semibold"}>{label}</span>
        </div>
      </div>
    </div>
  );
}
