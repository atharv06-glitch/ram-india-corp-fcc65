import Container from './Container';

export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="bg-brand-blue py-16 text-white sm:py-24">
      <Container>
        <p className="hero-enter text-[11px] font-medium tracking-[0.22em] text-white/80 uppercase">
          {eyebrow}
        </p>
        <h1 className="hero-enter mt-4 max-w-4xl font-display text-4xl font-bold tracking-[0.02em] uppercase leading-[1.08] sm:text-5xl xl:text-[64px]">
          {title}
        </h1>
        <div className="hero-enter-delay mt-6 max-w-2xl space-y-4 text-sm font-light leading-relaxed text-white/85 sm:text-base">
          {children}
        </div>
      </Container>
    </section>
  );
}
