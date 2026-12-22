import { Reveal } from "./reveal";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
};

/** Centred section heading: mono eyebrow, bold title in the primary colour, muted subtitle. */
export function SectionHeading({ id, eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      <p className="mb-3 font-mono text-[0.7rem] font-semibold tracking-[0.32em] text-muted-foreground uppercase sm:text-xs">
        {eyebrow}
      </p>
      <h2 id={id} className="text-4xl font-black tracking-tight text-primary sm:text-5xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p> : null}
    </Reveal>
  );
}
