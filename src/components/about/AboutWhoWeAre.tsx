import type { CSSProperties, ReactNode } from "react";
import { aboutWhoWeAreContent } from "@/content/about";
import { GridBackground } from "@/components/layout/GridBackground";
import { KeeploWordmark } from "@/components/layout/KeeploWordmark";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { stylisticAlternates } from "@/lib/typography";

/*
 * "ليش أسسنا كيبلو؟" (Figma "04 Who we are", desktop 212:17294, mobile 215:18193):
 * a heading with the process chips, then four cards — vision, the loop
 * diagram, the meaning of the name, and mission.
 *
 * Desktop: two rows of a wide and a narrow card (823 : 401), mirrored on the
 * second row. Mobile and tablet: one column in the order vision, loop, name,
 * mission (mobile frame). Tablet keeps the desktop layout inside the wide
 * cards (text on the right, illustration on the left), since they are as wide.
 *
 * The loop diagram plays its Figma Motion loop (src/styles/about-loop.css).
 *
 * Figma's card drop shadows are switched off, so none are drawn. The loop
 * card's hidden "الحلقة اللي نبنيها" label is left out.
 */

const content = aboutWhoWeAreContent;

function MountainIllustration({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 171 135" fill="none" className={className}>
      <g stroke="var(--navy-800)" strokeWidth="3.37" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="41.4" cy="31.5" r="12.6" fill="var(--white)" />
        <path d="M16.2 112.5 57.6 53.1l29.7 43.2v16.2H16.2Z" fill="var(--white)" />
        <path d="M49.5 112.5 104.4 27.9l54.9 84.6H49.5Z" fill="var(--white)" />
        <path d="m88.2 53.1 8.1 8.1 8.1-9 8.1 9.9 8.1-9" />
        <path d="M104.4 27.9V6.3" />
        <path d="m104.4 6.3 21.6 5.85-21.6 6.3V6.3Z" fill="var(--coral-500)" />
        <path
          strokeLinejoin="miter"
          d="M63.9 112.5c.15-.05.3-.11.46-.16M104.4 43.2l-.05.44M75.43 109.32c.31-.07.62-.14.93-.21M87.45 106.17c.3-.12.6-.24.89-.36M96.95 98.52c.08-.14.17-.28.25-.42.09-.15.18-.3.28-.44M106.48 89.14c.26-.23.52-.46.77-.7M110.77 77.03c-.02-.17-.04-.35-.07-.53-.02-.15-.05-.29-.07-.43M107.46 66.04c-.1-.27-.2-.55-.3-.83M104.53 55.03c-.04-.29-.08-.58-.12-.87"
        />
        <path
          d="M63.9 111.6c-6.75-9-9.45-13.5-9.45-18a9.45 9.45 0 0 1 18.9 0c0 4.5-2.7 9-9.45 18Z"
          fill="var(--coral-500)"
        />
        <circle cx="63.9" cy="93.15" r="3.15" fill="var(--white)" />
        <path d="M8.1 112.5h155.7" />
      </g>
    </svg>
  );
}

function TargetIllustration({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 86 86" fill="none" className={className}>
      <circle cx="43" cy="43" r="40.13" fill="var(--navy-100)" />
      <circle cx="43" cy="43" r="25.8" fill="var(--white)" />
      <circle cx="43" cy="43" r="11.47" fill="var(--coral-500)" />
      <g stroke="var(--navy-800)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M43 43 80.27 5.73" />
        <path d="M71.67 4.3H81.7v10.03" />
      </g>
    </svg>
  );
}

function Blob({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="-118 0 382 255" fill="none" className={className}>
      <path
        fill="var(--gold-300)"
        d="M260.9 194.52c10.67 34.18-6.17 52.19-50.54 54.03-44.37 1.84-81.9 3.81-112.59 5.91-30.69 2.1-62.55-1.97-95.58-12.22C-30.83 231.98-61.69 212.92-90.38 185.06c-28.69-27.87-35.03-59.29-19.02-94.26C-93.38 55.84-65.36 29.81-25.33 12.72 14.7-4.37 52.56-4.24 88.26 13.11c35.7 17.35 71.72 28.92 108.08 34.71 36.36 5.78 53.54 23.13 51.54 52.05-2 28.92 2.33 60.47 13.01 94.65Z"
      />
    </svg>
  );
}

/**
 * Each card reveals on its own when a third of it is in view, so on mobile
 * and tablet the cards appear one after another while scrolling (client
 * request). On desktop the second card of a row follows 100ms later.
 */
function CardReveal({ children }: { children: ReactNode }) {
  return <RevealGroup className="grid">{children}</RevealGroup>;
}

/**
 * Wide card (vision, mission): title and text on the right, illustration bottom-left.
 * On mobile the illustration is anchored to the card's bottom and the card
 * keeps 170px below the text for it (320px card − 150px of text in the 390px
 * frame), so on narrower phones the card grows instead of the text running
 * over the illustration.
 */
function StatementCard({
  title,
  text,
  className,
  titleClass,
  textClass,
  children,
  order,
}: {
  title: string;
  text: string;
  className: string;
  titleClass: string;
  textClass: string;
  children: ReactNode;
  order: number;
}) {
  return (
    <CardReveal>
      <article
        data-reveal=""
        style={revealOrder(order)}
        className={`relative isolate flex min-h-[320px] flex-col gap-xs overflow-hidden rounded-2xl p-xl max-md:pb-[170px] md:min-h-[246px] ${className}`}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {children}
        </div>
        <h3 className={`type-display-lg-bold ${titleClass}`}>{title}</h3>
        <p className={`type-body-md-regular md:max-w-[min(511px,calc(100%-200px))] ${textClass}`}>{text}</p>
      </article>
    </CardReveal>
  );
}

function MomentPill({
  label,
  highlighted = false,
  pulseDelay,
  className,
}: {
  label: string;
  highlighted?: boolean;
  /** Shifts the shared pulse keyframes so this pill peaks when the dot reaches it. */
  pulseDelay: string;
  className: string;
}) {
  return (
    <li
      style={{ "--pulse-delay": pulseDelay } as CSSProperties}
      className={`about-loop-pill absolute rounded-full border-[1.5px] border-navy-800 px-sm py-2xs whitespace-nowrap type-body-xs-semibold ${
        highlighted ? "bg-navy-800 text-text-inverse" : "bg-surface-primary text-text-primary"
      } ${className}`}
    >
      {label}
    </li>
  );
}

/** Coral card: the loop of moments around Keeplo (Figma "Vision illustration", 261×197). */
function LoopCard({ order }: { order: number }) {
  const { loop } = content;
  return (
    <CardReveal>
      <div
        data-reveal=""
        style={revealOrder(order)}
        className="grid min-h-[246px] place-items-center overflow-hidden rounded-2xl bg-coral-400 p-xl max-[359px]:px-0"
      >
        {/* On phones narrower than the 390px frame the 261px diagram doesn't fit inside the
            padding: drop the side padding so it stays centred, and scale it down a little so
            the side pills keep a margin. */}
        <div className="relative h-[197px] w-[261px] max-[359px]:scale-90">
          <svg
            aria-hidden="true"
            viewBox="0 0 168 168"
            fill="none"
            className="absolute top-[14px] left-[38px] size-[168px]"
          >
            <circle
              cx="84"
              cy="84"
              r="83"
              stroke="var(--white)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 8"
            />
          </svg>
          {/* Orbit: the arc and its gold dot turn around the circle (src/styles/about-loop.css). */}
          <div aria-hidden="true" className="about-loop-orbit absolute top-[15px] left-[39px] size-[166px]">
            <svg viewBox="0 0 87 87" fill="none" className="absolute -top-0.5 -left-0.5 size-[87px]">
              <path d="M85 2C41.2 2 2 41.2 2 85" stroke="var(--navy-800)" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <svg viewBox="0 0 18 18" fill="none" className="absolute -top-[9px] left-[74px] size-[18px]">
              <circle cx="9" cy="9" r="8" fill="var(--gold-200)" stroke="var(--navy-800)" strokeWidth="2" />
            </svg>
          </div>
          <span
            dir="ltr"
            className="absolute top-[60px] left-[84px] grid size-[76px] place-items-center rounded-full bg-navy-800 type-english-heading-sm text-text-inverse"
          >
            {loop.centre}
          </span>
          <ul>
            {/* Each pill pulses as the dot passes: right 2s, bottom 4s, left 6s, top 8s. */}
            <MomentPill label={loop.top} highlighted pulseDelay="-2s" className="top-0 left-[122px] -translate-x-1/2" />
            <MomentPill label={loop.right} pulseDelay="0s" className="top-[83px] right-0" />
            <MomentPill label={loop.bottom} pulseDelay="-6s" className="top-[166px] left-[122px] -translate-x-1/2" />
            <MomentPill label={loop.left} pulseDelay="-4s" className="top-[83px] left-0" />
          </ul>
        </div>
      </div>
    </CardReveal>
  );
}

/** Gold card: Keep + Loop = Keeplo. */
function NameCard({ order }: { order: number }) {
  const { name } = content;
  return (
    <CardReveal>
      <article
        data-reveal=""
        style={revealOrder(order)}
        className="flex min-h-[246px] flex-col items-center justify-center gap-sm overflow-hidden rounded-2xl bg-gold-200 p-xl text-center text-text-primary"
      >
        <h3 className="type-body-md-semibold">{name.question}</h3>
        <p dir="ltr" className="flex items-center gap-sm type-english-heading-md">
          <span className="-rotate-4 rounded-full bg-surface-primary px-xl py-xs">{name.keep}</span>
          <span aria-hidden="true">+</span>
          <span className="rotate-5 rounded-full bg-brand-secondary px-xl py-xs">{name.loop}</span>
        </p>
        <div className="flex flex-col items-center gap-xs">
          <KeeploWordmark title={name.wordmarkLabel} className="h-[49px] w-[180px] text-navy-800" />
          <p dir="ltr" className="type-english-body-sm">
            {name.tagline}
          </p>
        </div>
      </article>
    </CardReveal>
  );
}

export function AboutWhoWeAre() {
  return (
    <section aria-labelledby="who-we-are-title" className="relative overflow-clip">
      <GridBackground />

      <div className="layout-container relative flex flex-col gap-2xl py-2xl max-md:px-lg md:gap-4xl md:py-4xl lg:gap-5xl lg:py-5xl">
        <RevealGroup className="flex flex-col gap-md lg:flex-row lg:items-end lg:justify-between lg:gap-xl">
          <div className="flex flex-col gap-md">
            <Eyebrow style={revealOrder(0)}>{content.eyebrow}</Eyebrow>
            <h2
              id="who-we-are-title"
              data-reveal=""
              style={{ ...revealOrder(0), ...stylisticAlternates }}
              className="flex flex-col type-display-xl-bold text-text-primary"
            >
              <span>{content.heading.firstLine}</span>{" "}
              <span>{content.heading.secondLine}</span>
            </h2>
          </div>

          <div className="flex flex-col gap-md lg:max-w-[480px] lg:gap-lg">
            <p data-reveal="" style={revealOrder(1)} className="type-body-lg-regular text-text-secondary">
              {content.description}
            </p>
            <ol data-reveal="" style={revealOrder(2)} className="flex flex-wrap items-center gap-xs">
              {content.process.map((step, i) => (
                <li key={step} className="flex items-center gap-xs">
                  <span className="rounded-full bg-surface-subtle px-sm py-xs type-body-sm-semibold text-text-primary lg:px-md">
                    {step}
                  </span>
                  {i < content.process.length - 1 && (
                    <span aria-hidden="true" className="type-body-md-bold text-text-brand">
                      ←
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </RevealGroup>

        <div className="flex flex-col gap-md lg:gap-xl">
          <div className="flex flex-col gap-md lg:grid lg:grid-cols-[minmax(0,823fr)_minmax(309px,401fr)] lg:gap-xl">
            <StatementCard
              order={0}
              title={content.vision.title}
              text={content.vision.text}
              className="bg-surface-brand"
              titleClass="text-text-inverse"
              textClass="text-text-inverse"
            >
              <span className="absolute -left-[9px] size-[243px] rounded-full bg-navy-700 max-md:-bottom-[63px] md:top-[66px]" />
              <MountainIllustration className="absolute left-md h-[135px] w-[171px] max-md:bottom-[12px] md:top-[92px] md:left-[27px]" />
            </StatementCard>
            <LoopCard order={1} />
          </div>

          <div className="flex flex-col gap-md lg:grid lg:grid-cols-[minmax(309px,401fr)_minmax(0,823fr)] lg:gap-xl">
            <NameCard order={0} />
            <StatementCard
              order={1}
              title={content.mission.title}
              text={content.mission.text}
              className="bg-surface-accent-navy"
              titleClass="text-text-primary"
              textClass="text-text-secondary"
            >
              <Blob className="absolute -left-[118px] h-[255px] w-[382px] max-md:-bottom-[100px] md:top-[73px]" />
              <TargetIllustration className="absolute left-[28px] size-[86px] max-md:bottom-[24px] md:top-[132px] md:left-[44px]" />
            </StatementCard>
          </div>
        </div>
      </div>
    </section>
  );
}
