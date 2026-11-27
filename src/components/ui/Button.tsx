import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowLeftIcon, ArrowUpLeftIcon } from "./icons";

/*
 * Button, from the Figma "Button" component set. Only the types used so far
 * are implemented: Primary, Secondary, Secondary Inverse, Tertiary and Special.
 *
 * States follow the prototype: hover and pressed change colours (200ms /
 * 100ms ease-out, as in Figma's smart-animate), and keyboard focus shows the
 * Figma "Focus" ring.
 *
 * Sizes (Figma): sm = 40px, md = 48px, lg = 56px tall ("sm" stays 40px at every width). "md-lg" is md on
 * mobile and tablet and lg from the desktop breakpoint (hero); "sm-md" is sm
 * on mobile and md from tablet up (Keep-Loop section); "sm-lg" is sm on
 * mobile, md on tablet and lg on desktop ("ليش Keeplo؟").
 */

export type ButtonVariant = "primary" | "danger" | "secondary" | "secondaryInverse" | "tertiary" | "special";
export type ButtonSize = "sm" | "sm-md" | "sm-lg" | "md" | "lg" | "md-lg";

const base =
  "group/button inline-flex shrink-0 items-center rounded-full whitespace-nowrap select-none " +
  "transition-[background-color,box-shadow,color] duration-200 ease-out active:duration-100 " +
  "focus-visible:outline-none " +
  // Instant "pop" on hover and a slight press-in, like the nav items (not in Figma; client request).
  "hover:scale-[1.04] active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-secondary text-text-on-brand hover:bg-coral-400 active:bg-coral-600 " +
    "focus-visible:shadow-[0_0_0_4px_var(--coral-200)]",
  // Primary filled with status/error (portal "تأكيد طلب الإلغاء").
  danger:
    "bg-status-error text-text-on-brand hover:bg-error-600 active:bg-error-700 " +
    "focus-visible:shadow-[0_0_0_4px_var(--error-200)]",
  secondary:
    "border-[1.5px] border-navy-800 bg-transparent text-navy-800 hover:bg-navy-50 active:bg-navy-100 " +
    "focus-visible:bg-white focus-visible:shadow-[0_0_0_3px_var(--navy-300)]",
  // On navy backgrounds. Focus: navy fill with a 35% white ring (Figma "Focus").
  secondaryInverse:
    "border-[1.5px] border-white bg-transparent text-white hover:bg-surface-inverse-hover active:bg-surface-inverse-pressed " +
    "focus-visible:bg-navy-800 focus-visible:shadow-[0_0_0_4px_rgb(252_252_252/0.35)]",
  tertiary:
    "bg-transparent text-navy-800 hover:bg-navy-50 active:bg-navy-100 " +
    "focus-visible:bg-white focus-visible:shadow-[0_0_0_3px_var(--navy-300)]",
  special:
    "bg-brand-secondary text-text-on-brand shadow-[3px_3px_0_0_var(--gold-300)] " +
    "hover:bg-coral-400 hover:shadow-[5px_5px_0_0_var(--gold-300)] " +
    "active:bg-coral-600 active:shadow-[1px_1px_0_0_var(--gold-400)] " +
    "focus-visible:shadow-[3px_3px_0_0_var(--gold-300),0_0_0_4px_var(--coral-200)]",
};

/* Padding per type and size, from the Figma variants. */
const sizes: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: {
    sm: "h-10 gap-1.5 px-xl",
    "sm-md": "h-10 gap-1.5 px-xl md:h-12 md:gap-xs md:px-2xl",
    "sm-lg": "h-10 gap-1.5 px-xl md:h-12 md:gap-xs md:px-2xl lg:h-14 lg:px-3xl",
    md: "h-12 gap-xs px-2xl",
    lg: "h-14 gap-xs px-3xl",
    "md-lg": "h-12 gap-xs px-2xl lg:h-14 lg:px-3xl",
  },
  danger: {
    sm: "h-10 gap-1.5 px-xl",
    "sm-md": "h-10 gap-1.5 px-xl md:h-12 md:gap-xs md:px-2xl",
    "sm-lg": "h-10 gap-1.5 px-xl md:h-12 md:gap-xs md:px-2xl lg:h-14 lg:px-3xl",
    md: "h-12 gap-xs px-2xl",
    lg: "h-14 gap-xs px-3xl",
    "md-lg": "h-12 gap-xs px-2xl lg:h-14 lg:px-3xl",
  },
  secondary: {
    sm: "h-10 gap-1.5 px-xl",
    "sm-md": "h-10 gap-1.5 px-xl md:h-12 md:gap-xs md:px-2xl",
    "sm-lg": "h-10 gap-1.5 px-xl md:h-12 md:gap-xs md:px-2xl lg:h-14 lg:px-3xl",
    md: "h-12 gap-xs px-2xl",
    lg: "h-14 gap-xs px-3xl",
    "md-lg": "h-12 gap-xs px-2xl lg:h-14 lg:px-3xl",
  },
  secondaryInverse: {
    sm: "h-10 gap-1.5 px-xl",
    "sm-md": "h-10 gap-1.5 px-xl md:h-12 md:gap-xs md:px-2xl",
    "sm-lg": "h-10 gap-1.5 px-xl md:h-12 md:gap-xs md:px-2xl lg:h-14 lg:px-3xl",
    md: "h-12 gap-xs px-2xl",
    lg: "h-14 gap-xs px-3xl",
    "md-lg": "h-12 gap-xs px-2xl lg:h-14 lg:px-3xl",
  },
  tertiary: {
    sm: "h-10 gap-1.5 px-md",
    "sm-md": "h-10 gap-1.5 px-md md:h-12 md:gap-xs md:px-lg",
    "sm-lg": "h-10 gap-1.5 px-md md:h-12 md:gap-xs md:px-lg lg:h-14 lg:px-xl",
    md: "h-12 gap-xs px-lg",
    lg: "h-14 gap-xs px-xl",
    "md-lg": "h-12 gap-xs px-lg lg:h-14 lg:px-xl",
  },
  // Special: the icon disc sits at the inline end (left) with a small inset.
  special: {
    sm: "h-10 gap-sm ps-md pe-1",
    "sm-md": "h-10 gap-sm ps-md pe-1 md:h-12 md:pe-1.5",
    "sm-lg": "h-10 gap-sm ps-md pe-1 md:h-12 md:pe-1.5 lg:h-14 lg:ps-lg lg:pe-xs",
    md: "h-12 gap-sm ps-md pe-1.5",
    lg: "h-14 gap-sm ps-lg pe-xs",
    "md-lg": "h-12 gap-sm ps-md pe-1.5 lg:h-14 lg:ps-lg lg:pe-xs",
  },
};

/* Label text style. Medium buttons use Button/md on mobile and Button/lg on desktop. */
export const buttonLabelClassName: Record<ButtonSize, string> = {
  // Figma "Small" buttons on the Keeplo Ring page use the Button/lg label.
  sm: "type-button-lg",
  "sm-md": "type-button-md lg:type-button-lg",
  "sm-lg": "type-button-md lg:type-button-lg",
  md: "type-button-md lg:type-button-lg",
  lg: "type-button-lg",
  "md-lg": "type-button-md lg:type-button-lg",
};

const iconDiscSizes: Record<ButtonSize, string> = {
  sm: "size-8",
  "sm-md": "size-8 md:size-9",
  "sm-lg": "size-8 md:size-9 lg:size-10",
  md: "size-9",
  lg: "size-10",
  "md-lg": "size-9 lg:size-10",
};

const iconSizes: Record<ButtonSize, string> = {
  sm: "size-4",
  "sm-md": "size-4 md:size-4.5",
  "sm-lg": "size-4 md:size-4.5 lg:size-5",
  md: "size-4.5",
  lg: "size-5",
  "md-lg": "size-4.5 lg:size-5",
};

/**
 * `spread` = Figma "auto" gap: label and icon pushed to opposite ends (for
 * full-width buttons). Otherwise content is centred.
 */
export function buttonClassName(variant: ButtonVariant, size: ButtonSize, className = "", spread = false) {
  return [base, spread ? "justify-between" : "justify-center", variants[variant], sizes[variant][size], className]
    .filter(Boolean)
    .join(" ");
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className" | "children"> & {
  variant: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Trailing icon (after the label, i.e. on its left in RTL). */
  icon?: "arrowLeft";
  /** Push label and icon to opposite ends (Figma "auto" gap), for full-width buttons. */
  spread?: boolean;
  children: ReactNode;
};

/** A link styled as a button. All buttons on the marketing pages navigate. */
export function ButtonLink({ variant, size = "lg", className, icon, spread, children, ...props }: ButtonLinkProps) {
  return (
    <Link {...props} className={buttonClassName(variant, size, className, spread)}>
      <span className={buttonLabelClassName[size]}>{children}</span>
      {icon === "arrowLeft" && <ArrowLeftIcon className={iconSizes[size]} />}
      {variant === "special" && (
        <span
          aria-hidden="true"
          className={
            "grid place-items-center rounded-full bg-gold-300 text-brand-primary transition-colors duration-200 ease-out " +
            "group-hover/button:bg-gold-200 group-active/button:bg-gold-400 " +
            iconDiscSizes[size]
          }
        >
          {/* Points left (forward in RTL) and turns to up-left on hover, as in Figma. */}
          <ArrowUpLeftIcon
            className={`-rotate-45 transition-transform duration-200 ease-out group-hover/button:rotate-0 motion-reduce:transition-none ${iconSizes[size]}`}
          />
        </span>
      )}
    </Link>
  );
}

/* Figma "Disabled" variants: grey fill (primary, special) or grey outline and
 * label (secondary, tertiary), no hover. Not applied while loading: the
 * "Loading" variant keeps the normal colours. */
const disabledStyles: Record<ButtonVariant, string> = {
  primary: "data-off:bg-grey-200 data-off:text-grey-400",
  danger: "data-off:bg-grey-200 data-off:text-grey-400",
  special: "data-off:bg-grey-200 data-off:text-grey-400 data-off:shadow-none",
  secondary: "data-off:border-grey-300 data-off:text-grey-400",
  secondaryInverse: "data-off:border-border-inverse-disabled data-off:text-text-inverse-disabled",
  tertiary: "data-off:text-grey-400",
};

/** Figma "Loading" variant spinner (16px, three-quarter ring). */
function ButtonSpinner() {
  return (
    <span
      aria-hidden="true"
      className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]"
    />
  );
}

type ButtonProps = Omit<ComponentProps<"button">, "className" | "children"> & {
  variant: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Shows the Figma "Loading" state: spinner, `loadingLabel`, not clickable. */
  loading?: boolean;
  loadingLabel?: string;
  children: ReactNode;
};

/** A real <button> with the same looks as ButtonLink (forms and dialogs). */
export function Button({
  variant,
  size = "lg",
  className,
  loading = false,
  loadingLabel,
  disabled,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      data-off={disabled && !loading ? "" : undefined}
      aria-busy={loading || undefined}
      className={buttonClassName(
        variant,
        size,
        `disabled:pointer-events-none ${disabledStyles[variant]} ${className ?? ""}`,
      )}
    >
      {loading && <ButtonSpinner />}
      <span className={buttonLabelClassName[size]}>{loading && loadingLabel ? loadingLabel : children}</span>
    </button>
  );
}
