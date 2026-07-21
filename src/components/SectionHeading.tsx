import Reveal from "./Reveal";

export default function SectionHeading({
  label,
  heading,
  sub,
}: {
  label: string;
  heading: string;
  sub?: string;
}) {
  return (
    <Reveal>
      <p className="font-mono text-sm tracking-wide text-brand">{"// " + label}</p>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {heading}
      </h2>
      {sub && <p className="mt-4 max-w-2xl text-lg text-mute">{sub}</p>}
    </Reveal>
  );
}
