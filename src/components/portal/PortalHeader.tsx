import { HeroBackground } from "@/components/home/HeroBackground";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { portalHeader } from "@/content/portal";
import { Suspense } from "react";
import { PortalTabs, PortalTabsList } from "./PortalTabs";

/*
 * "01 Portal header" (Figma component "Portal header" 266:17923; desktop in
 * 266:17634, mobile in 282:17319): greeting (the page's H1), supporting
 * line and the section tabs, on white with the homepage "Background — Grid"
 * cut off at the bottom border. The navbar floats over the top.
 */
export function PortalHeader({ firstName }: { firstName: string }) {
  return (
    <header className="relative isolate overflow-clip border-b border-border-default bg-surface-primary">
      <HeroBackground />
      <RevealGroup className="relative mx-auto flex max-w-[1264px] flex-col gap-lg pt-[96px] md:px-2xl md:pt-[136px] lg:gap-2xl lg:pt-[184px]">
        <div className="flex flex-col gap-2xs px-lg md:px-0 lg:gap-xs">
          <h1
            data-reveal=""
            style={revealOrder(0)}
            className="type-display-sm-bold text-text-primary md:type-display-md-bold"
          >
            {portalHeader.greeting(firstName)}
          </h1>
          <p
            data-reveal=""
            style={revealOrder(1)}
            className="type-body-md-regular text-text-secondary lg:type-body-lg-regular"
          >
            {portalHeader.subtitle}
          </p>
        </div>
        <div data-reveal="" style={revealOrder(2)}>
          <Suspense fallback={<PortalTabsList />}>
            <PortalTabs />
          </Suspense>
        </div>
      </RevealGroup>
    </header>
  );
}
