import { meetingSteps } from "@/content/book-meeting";

/*
 * Progress of the request card.
 * - Tablet and up: the Figma "Meeting step" row (01 الموعد · 02 بياناتك ·
 *   03 التأكيد); the current step is navy with a coral number and bar, done
 *   steps are blue-grey, upcoming ones grey.
 * - Mobile: "الخطوة 2 من 4", the step name and a coral bar (four steps,
 *   because day and time are separate screens there).
 * Both are a text summary for screen readers; the bars are decoration.
 */
export function MeetingStepper({ desktopStep, mobileStep }: { desktopStep: 1 | 2 | 3; mobileStep: 1 | 2 | 3 | 4 }) {
  const mobileTotal = meetingSteps.mobile.labels.length;

  return (
    <>
      <ol className="hidden gap-xl md:flex">
        {meetingSteps.desktop.map((step, i) => {
          const position = i + 1;
          const state = position === desktopStep ? "current" : position < desktopStep ? "done" : "upcoming";
          return (
            <li key={step.number} aria-current={state === "current" ? "step" : undefined} className="flex flex-1 flex-col gap-xs">
              <span
                className={`flex gap-xs type-body-xs-semibold ${
                  state === "current" ? "text-text-primary" : state === "done" ? "text-text-secondary" : "text-text-disabled"
                }`}
              >
                <span className={state === "current" ? "text-text-brand" : undefined}>{step.number}</span>
                {step.label}
              </span>
              <span
                aria-hidden="true"
                className={`h-0.5 w-full ${
                  state === "current" ? "bg-text-brand" : state === "done" ? "bg-grey-400" : "bg-border-default"
                }`}
              />
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-xs md:hidden">
        <p className="flex justify-between type-body-xs-semibold">
          <span className="text-text-primary">{meetingSteps.mobile.labels[mobileStep - 1]}</span>
          <span className="text-text-tertiary">{meetingSteps.mobile.count(mobileStep, mobileTotal)}</span>
        </p>
        <span aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-border-default">
          <span
            className="block h-full rounded-full bg-text-brand transition-[width] duration-300 ease-out motion-reduce:transition-none"
            style={{ width: `${(mobileStep / mobileTotal) * 100}%` }}
          />
        </span>
      </div>
    </>
  );
}
