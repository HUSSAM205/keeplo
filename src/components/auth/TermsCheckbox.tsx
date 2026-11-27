import Link from "next/link";
import { useId } from "react";
import { textLinkClass } from "@/components/ui/form-control";
import type { NavLink } from "@/content/navigation";

/*
 * "أوافق على الشروط والأحكام وسياسة الخصوصية" (Figma "Checkbox", Unchecked /
 * Checked): a native checkbox drawn as a 20px box, navy with a white tick
 * when checked. The two policy names are links (new tab); clicking them
 * doesn't tick the box, clicking the rest of the text does.
 */
export type TermsLabel = { before: string; terms: NavLink; between: string; privacy: NavLink };

const linkClass = `underline underline-offset-2 ${textLinkClass}`;

function PolicyLink({ link }: { link: NavLink }) {
  return (
    <Link href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {link.label}
    </Link>
  );
}

export function TermsCheckbox({
  label,
  error,
  defaultChecked,
  disabled,
}: {
  label: TermsLabel;
  error?: string;
  defaultChecked?: boolean;
  disabled?: boolean;
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-xs">
      <div className="flex items-start gap-xs self-start">
        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input
            id={id}
            type="checkbox"
            name="terms"
            data-field="terms"
            defaultChecked={defaultChecked}
            disabled={disabled}
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={
              "peer size-5 cursor-pointer appearance-none rounded-sm border border-border-strong bg-surface-primary " +
              "transition-colors duration-150 ease-out checked:border-brand-primary checked:bg-brand-primary " +
              "aria-invalid:border-status-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 " +
              "motion-reduce:transition-none"
            }
          />
          <svg
            viewBox="0 0 12 10"
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none absolute h-2.5 w-3 text-text-inverse opacity-0 peer-checked:opacity-100"
          >
            <path d="m1 5 3.5 3.5L11 1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <label htmlFor={id} className="cursor-pointer type-body-sm-regular text-text-secondary">
          {label.before}
          <PolicyLink link={label.terms} />
          {label.between}
          <PolicyLink link={label.privacy} />
        </label>
      </div>
      {error && (
        <p id={errorId} className="type-body-xs-regular text-text-error">
          {error}
        </p>
      )}
    </div>
  );
}
