import { Starfield } from "./starfield";

/** Fixed decorative backdrop: soft top glow, light rays and a twinkling starfield. */
export function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-[-22rem] left-[calc(50%-32rem)] h-[44rem] w-[64rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      {/* Centered with offsets, not transforms, so the layer never shifts while styles settle. */}
      <div className="light-rays absolute top-0 -left-1/4 h-[115%] w-[150%]" />
      <Starfield />
    </div>
  );
}
