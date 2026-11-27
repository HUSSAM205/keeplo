/*
 * Text input / textarea look from the Figma "Form field" component set
 * (238:10251), shared by the Contact form and the auth screens.
 *
 * States: Default (tinted), Focus (white, 2px navy), Filled (white), Error
 * (white, 1.5px red). The extra border weight is an inset shadow, so the
 * field never changes size. Text is Body/lg on mobile (16px, so iOS doesn't
 * zoom on focus) and Body/md from desktop up.
 */
export const inputControlClass =
  // scroll-mt keeps a focused field clear of a floating navbar.
  "block w-full scroll-mt-[140px] rounded-lg border border-border-default bg-surface-subtle px-md " +
  "type-body-lg-regular text-text-primary placeholder:text-text-tertiary lg:type-body-md-regular " +
  "transition-[border-color,box-shadow,background-color] duration-150 ease-out motion-reduce:transition-none " +
  "not-placeholder-shown:bg-white " +
  "focus:border-navy-800 focus:bg-white focus:shadow-[inset_0_0_0_1px_var(--navy-800)] focus:outline-none " +
  "aria-invalid:border-status-error aria-invalid:bg-white aria-invalid:shadow-[inset_0_0_0_0.5px_var(--status-error)] " +
  "aria-invalid:focus:border-status-error aria-invalid:focus:shadow-[inset_0_0_0_1px_var(--status-error)]";

/** Inline text link (coral) used next to form controls. */
export const textLinkClass =
  "rounded-xs text-text-link hover:text-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800";
