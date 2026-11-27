import type { CSSProperties } from "react";
import { ringTryContent, type RingTryDeviceId } from "@/content/keeplo-ring-try";

/*
 * Device frame of the Try-it page: a thick grey-900 bezel (8px, 12px from
 * lg) with large rounded corners and the screen directly inside, after the
 * client's reference (replaces the Figma device bodies). The screen is where
 * the interactive demo will be embedded later; until then it shows a marked
 * placeholder.
 *
 * The caller sets the size (width, height or aspect ratio), so each device
 * can be fitted to the screen height.
 */
export function RingTryDevice({
  device,
  style,
  className = "",
}: {
  device: RingTryDeviceId;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <div
      style={style}
      className={`overflow-hidden rounded-[32px] border-8 border-grey-900 bg-surface-primary shadow-[0_24px_48px_-24px_var(--effect-shadow-soft)] lg:rounded-[44px] lg:border-12 ${className}`}
    >
      {/* Screen: the demo goes here. */}
      <div className="grid size-full place-items-center p-md">
        <div className="grid size-full place-items-center rounded-xl border-[1.5px] border-dashed border-border-strong bg-surface-secondary p-sm text-center">
          <span className="type-body-sm-medium text-text-tertiary">{ringTryContent.devicePlaceholder[device]}</span>
        </div>
      </div>
    </div>
  );
}
