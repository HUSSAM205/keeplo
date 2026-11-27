"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { authShared } from "@/content/auth";
import { toLatinDigits } from "@/lib/phone";

/*
 * Verification code boxes (Figma "OTP digit": Empty, Focus, Filled).
 *
 * One input per digit, read left to right like the design. Typing moves to
 * the next box, Backspace on an empty box goes back, arrows move between
 * boxes, and a pasted or autofilled code (autocomplete="one-time-code") is
 * spread across the boxes. Arabic-Indic digits are accepted. The joined
 * code is submitted as the hidden `code` field.
 *
 * Boxes are 48×64 in Figma; they shrink to fit narrow phones.
 */
export function OtpInput({
  digits,
  onChange,
  invalid,
  describedBy,
  disabled,
}: {
  digits: string[];
  onChange: (digits: string[]) => void;
  invalid?: boolean;
  /** Id of the message describing the code (e.g. the error alert). */
  describedBy?: string;
  disabled?: boolean;
}) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const length = digits.length;
  const firstEmpty = digits.findIndex((digit) => !digit);

  function focusBox(index: number) {
    inputs.current[Math.max(0, Math.min(length - 1, index))]?.focus();
  }

  /** Digits only, Arabic-Indic digits turned into Latin ones. */
  function clean(text: string) {
    return toLatinDigits(text).replace(/\D/g, "");
  }

  /** Writes `text` from box `start` onward and focuses the box after it. */
  function fill(start: number, text: string) {
    const typed = clean(text).slice(0, length - start);
    if (!typed) return;
    const next = [...digits];
    for (let i = 0; i < typed.length; i++) next[start + i] = typed[i];
    onChange(next);
    focusBox(start + typed.length);
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      event.preventDefault();
      const next = [...digits];
      next[index - 1] = "";
      onChange(next);
      focusBox(index - 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusBox(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focusBox(index + 1);
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = clean(event.clipboardData.getData("text"));
    // A whole code fills every box, whichever box it was pasted into.
    if (pasted.length >= length) fill(0, pasted);
    else fill(index, pasted);
  }

  function handleChange(index: number, value: string) {
    const digit = digits[index];
    if (!value) {
      const next = [...digits];
      next[index] = "";
      onChange(next);
      return;
    }
    const typed = clean(value);
    if (typed.length > length) {
      // Autofill appended a full code to the digit already in the box: keep the code.
      fill(0, typed.slice(-length));
    } else if (typed.length === length) {
      // A full code (one-time-code autofill, password manager) replaces all boxes.
      fill(0, typed);
    } else if (digit && typed.length === 2) {
      // Typing into a filled box gives two characters: keep the new one.
      fill(index, typed.startsWith(digit) ? typed.slice(1) : typed.slice(0, 1));
    } else {
      fill(index, typed);
    }
  }

  return (
    <div role="group" aria-label={authShared.a11y.codeGroup} dir="ltr" className="flex w-full max-w-[328px] justify-center gap-xs">
      <input type="hidden" name="code" value={digits.join("")} />
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputs.current[index] = element;
          }}
          // The first empty box takes focus when the form reports an error.
          data-field={index === (firstEmpty === -1 ? 0 : firstEmpty) ? "code" : undefined}
          value={digit}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          onFocus={(event) => event.target.select()}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={index === 0 ? length : 2}
          disabled={disabled}
          aria-label={authShared.a11y.codeDigit(index + 1, length)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={
            "h-14 min-w-0 flex-1 rounded-lg border border-border-default bg-surface-subtle text-center type-display-xs-bold text-text-primary caret-brand-primary sm:h-16 sm:max-w-12 " +
            "transition-[border-color,box-shadow,background-color] duration-150 ease-out motion-reduce:transition-none " +
            "not-placeholder-shown:border-border-strong not-placeholder-shown:bg-surface-primary " +
            "focus:border-brand-primary focus:bg-surface-primary focus:shadow-[inset_0_0_0_1px_var(--brand-primary)] focus:outline-none"
          }
          placeholder=" "
        />
      ))}
    </div>
  );
}
