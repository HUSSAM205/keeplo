/*
 * Hero "Background — Grid" (Figma): a faint grid with a radial fade, a soft
 * blue glow, two coral tiles and four coral nodes on grid intersections.
 * Layers whose Figma fill opacity is 0 (coral glow, vignette) or that are
 * invisible on white (white tiles) are left out.
 *
 * The grid is anchored on the page centre, so decorations are placed by their
 * distance from the centre: 80px cells on desktop, 65px cells below lg.
 */

type Decoration = { x: number; y: number };

// Offsets from the horizontal centre and from the top of the hero, in px.
const mobile = {
  tiles: [
    { x: -194, y: 456 },
    { x: 131, y: 1 },
  ],
  nodes: [
    { x: -65, y: 65 },
    { x: 130, y: 65 },
    { x: -130, y: 520 },
    { x: 130, y: 455 },
  ],
};

const desktop = {
  tiles: [
    { x: -639, y: 486 },
    { x: 641, y: 246 },
  ],
  nodes: [
    { x: -560, y: 85 },
    { x: 560, y: 245 },
    { x: -640, y: 405 },
    { x: 480, y: 485 },
  ],
};

function position({ x, y }: Decoration) {
  return { left: `calc(50% + ${x}px)`, top: `${y}px` };
}

function Decorations({ tiles, nodes, tileClass, className }: typeof mobile & { tileClass: string; className: string }) {
  return (
    <div className={className}>
      {tiles.map((tile) => (
        <span
          key={`${tile.x}-${tile.y}`}
          style={position(tile)}
          className={`absolute border border-pattern-coral-soft bg-linear-to-r from-pattern-coral-soft to-transparent ${tileClass}`}
        />
      ))}
      {nodes.map((node) => (
        <span
          key={`${node.x}-${node.y}`}
          style={position(node)}
          className="absolute size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-secondary"
        />
      ))}
    </div>
  );
}

export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Glow / blue: rgb(46 85 214) has no token; Figma layer 90% x fill 10% x stop 50%. */}
      <div className="absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_45%_42%_at_50%_40%,rgb(46_85_214/0.045),transparent)] lg:h-[810px]" />

      {/* Grid lines with the Figma "Mask / radial fade". */}
      <div
        className={
          "absolute inset-x-0 top-0 h-[780px] [--cell:65px] [--offset-y:0px] lg:h-[810px] lg:[--cell:80px] lg:[--offset-y:5px] " +
          "bg-[linear-gradient(to_right,var(--pattern-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--pattern-grid-line)_1px,transparent_1px)] " +
          "bg-size-[var(--cell)_var(--cell)] bg-position-[calc(50%+var(--cell)/2)_var(--offset-y)] " +
          "mask-[radial-gradient(ellipse_83%_91%_at_50%_42%,#000_0%,rgb(0_0_0/0.9)_70%,rgb(0_0_0/0.25)_100%)]"
        }
      />

      <Decorations {...mobile} tileClass="size-16" className="lg:hidden" />
      <Decorations {...desktop} tileClass="size-[79px]" className="hidden lg:block" />
    </div>
  );
}
