import { ringForBusinessContent, ringSectionIds, type RingOfferTile } from "@/content/keeplo-ring";
import { ButtonLink } from "@/components/ui/Button";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { RingOfferIllustration } from "./RingOfferIcons";
import { RingInViewTiles } from "./RingInViewTiles";

/*
 * "للمنشأة" (Figma "05 For business (what we offer)" desktop 363:19504,
 * mobile 338:14770): heading, a bento of offer tiles, two buttons and a link
 * to the FAQ.
 *
 * Bento: from lg the two Figma rows (wide navy tile + two tiles, then four
 * tiles); md, two columns with the navy tile across both; mobile, one column.
 * Tile illustrations move on hover (desktop) or when the card reaches the
 * middle of the screen (mobile): client request, see RingInViewTiles.
 */

const tagBase = "rounded-full border px-sm py-2xs text-[0.75rem] leading-5 font-medium text-text-secondary";

function OfferTile({ tile, order }: { tile: RingOfferTile; order: number }) {
  return (
    <li
      data-reveal=""
      style={revealOrder(order)}
      className={
        "ring-offer-tile flex flex-col gap-xs rounded-2xl border p-xl " +
        (tile.gold ? "border-gold-300 bg-gold-100" : "border-border-default bg-grey-50")
      }
    >
      {/* Illustration at the start (right), tag at the end. */}
      <div className="flex items-start justify-between gap-md">
        <RingOfferIllustration icon={tile.icon} className="size-18 shrink-0" />
        <span className={`${tagBase} bg-ring-surface-card ${tile.gold ? "border-gold-300" : "border-border-default"}`}>
          {tile.tag}
        </span>
      </div>
      <div className="mt-auto flex flex-col gap-xs lg:pt-10">
        <h3 className="type-body-lg-semibold text-text-primary">{tile.title}</h3>
        <p className="type-body-sm-regular text-text-secondary">{tile.description}</p>
      </div>
    </li>
  );
}

function FeatureTile({ order }: { order: number }) {
  const feature = ringForBusinessContent.feature;
  return (
    <li
      data-reveal=""
      style={revealOrder(order)}
      className="flex flex-col gap-xl rounded-2xl bg-surface-brand p-xl md:col-span-2 md:flex-row md:items-center md:p-2xl lg:col-span-1"
    >
      <div className="flex flex-1 flex-col items-start gap-sm">
        <span className="rounded-full bg-navy-700 px-sm py-2xs text-[0.75rem] leading-5 font-medium text-text-inverse-secondary">
          {feature.tag}
        </span>
        <h3 className="type-display-sm-bold text-text-inverse">{feature.title}</h3>
        <p className="type-body-md-regular text-text-inverse-secondary">{feature.description}</p>
      </div>

      {/* Vignette: staff press "جاهز", the customer's phone gets the alert. */}
      <div aria-hidden="true" className="flex shrink-0 flex-col items-center gap-xs self-center">
        <span className="rounded-full bg-brand-secondary px-xl py-xs type-button-md text-text-on-brand">
          {feature.staffButton}
        </span>
        <span className="h-7 border-s-2 border-dashed border-gold-300" />
        <span className="flex items-center gap-sm rounded-lg bg-ring-surface-card px-md py-sm">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-secondary">
            <svg viewBox="0 0 14 10" className="h-2.5 w-3.5" focusable="false">
              <path d="M1.5 5 5.5 8.5 12.5 1.5" fill="none" stroke="var(--white)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="type-body-sm-medium text-text-primary">{feature.notificationTitle}</span>
            <span className="text-[0.75rem] leading-5 font-medium text-text-tertiary">{feature.notificationText}</span>
          </span>
        </span>
      </div>
    </li>
  );
}

export function RingForBusiness() {
  const content = ringForBusinessContent;
  const [firstRow, secondRow] = [content.tiles.slice(0, 2), content.tiles.slice(2)];

  return (
    <section
      id={ringSectionIds.forBusiness}
      aria-labelledby="ring-business-title"
      className="relative scroll-mt-[72px] py-4xl lg:scroll-mt-[96px]"
    >
      <div className="layout-container flex flex-col items-center gap-2xl lg:gap-4xl">
        <RevealGroup className="flex flex-col items-center text-center">
          <p data-reveal="" style={revealOrder(0)} className="flex items-center gap-xs type-body-sm-semibold text-text-secondary">
            {content.eyebrow}
            <span aria-hidden="true" className="size-[7px] rounded-full bg-brand-secondary" />
          </p>
          <h2
            id="ring-business-title"
            data-reveal=""
            style={revealOrder(0)}
            className="type-display-md-bold md:type-display-xl-bold"
          >
            <span className="block text-text-disabled">
              {content.headline.before} <bdi dir="ltr">{content.headline.product}</bdi>
            </span>{" "}
            <span className="block text-text-primary">{content.headline.secondLine}</span>
          </h2>
        </RevealGroup>

        <RevealGroup threshold={0.15} className="w-full">
          <RingInViewTiles className="flex flex-col gap-sm md:gap-xl">
            <ul className="grid gap-sm md:grid-cols-2 md:gap-xl lg:grid-cols-[588fr_306fr_306fr]">
              <FeatureTile order={0} />
              {firstRow.map((tile, index) => (
                <OfferTile key={tile.title} tile={tile} order={index + 1} />
              ))}
            </ul>
            <ul className="grid gap-sm md:grid-cols-2 md:gap-xl lg:grid-cols-4">
              {secondRow.map((tile, index) => (
                <OfferTile key={tile.title} tile={tile} order={index + 3} />
              ))}
            </ul>
          </RingInViewTiles>
        </RevealGroup>

        <RevealGroup className="flex w-full flex-col items-center gap-md md:w-auto">
          <div
            data-reveal=""
            style={revealOrder(0)}
            className="flex w-full flex-col gap-sm md:w-auto md:flex-row md:justify-center"
          >
            <ButtonLink href={content.primaryAction.href} variant="primary" size="md-lg">
              {content.primaryAction.label}
            </ButtonLink>
            <ButtonLink href={content.secondaryAction.href} variant="secondary" size="md-lg">
              {content.secondaryAction.label}
            </ButtonLink>
          </div>
          <a
            href={content.faqLink.href}
            data-reveal=""
            style={revealOrder(1)}
            className="rounded-sm type-body-sm-medium text-text-tertiary underline underline-offset-4 transition-colors duration-200 ease-out hover:text-text-secondary focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]"
          >
            {content.faqLink.label}
          </a>
        </RevealGroup>
      </div>
    </section>
  );
}
