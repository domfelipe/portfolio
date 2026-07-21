export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-bg" />
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,black_30%,transparent_100%)]" />
      <div className="absolute -top-48 -left-48 h-[36rem] w-[36rem] animate-drift rounded-full bg-[var(--glow-a)] blur-3xl" />
      <div className="absolute -right-48 -bottom-56 h-[40rem] w-[40rem] animate-drift-slow rounded-full bg-[var(--glow-b)] blur-3xl" />
      <div className="noise absolute inset-0 opacity-[0.05]" />
    </div>
  );
}
