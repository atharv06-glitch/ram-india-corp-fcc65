import Container from '../../components/layout/Container';
import SectionHeading from '../../components/layout/SectionHeading';
import { people } from '../../data/about';
import { leadership } from '../../data/team';

// The logo's "R", used as a quiet outline behind the founder.
function RMark({ className }) {
  return (
    <svg viewBox="0 0 360 440" fill="none" aria-hidden="true" className={className}>
      <path
        d="M40 420V20h155c78 0 130 45 130 112 0 56-34 95-92 108l108 180h-86L156 250H116v170H40zm76-226h78c36 0 58-20 58-52s-22-50-58-50h-78v102z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Portrait({ photo, sizes, className }) {
  return (
    <img
      src={photo.image}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      alt={photo.alt}
      className={`object-cover object-top ${className}`}
    />
  );
}

export default function LeadershipSection() {
  const [founder, ...directors] = people;

  return (
    <section id="leadership" className="overflow-hidden bg-cream py-20 text-ink sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="LEADERSHIP"
          title="THE PEOPLE BEHIND"
          accentTitle="THE VISION."
          stacked
        />

        {/* Founder */}
        <article className="mt-14 grid bg-brand-blue text-white lg:grid-cols-[5fr_7fr]">
          <div data-anim="reveal" className="relative min-h-[420px] lg:min-h-[640px]">
            <Portrait
              photo={leadership.founder}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="absolute inset-0 h-full w-full"
            />
          </div>

          <div className="relative overflow-hidden p-7 sm:p-12 xl:p-16">
            <RMark className="pointer-events-none absolute -right-10 -bottom-16 h-[460px] w-auto text-white/15" />
            <div className="relative">
              <p data-anim="up" className="text-[11px] font-medium tracking-[0.22em] text-white/80 uppercase">
                {founder.role}
              </p>
              <h3 data-anim="heading" className="mt-3 font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl xl:text-6xl">
                {founder.name}
              </h3>
              <p data-anim="up" className="mt-8 border-t border-white/25 pt-8 text-2xl font-light leading-snug sm:text-[30px]">
                {founder.headline}
              </p>
              <div data-anim="up" className="mt-6 max-w-xl space-y-4 text-sm font-light leading-relaxed text-white/85 sm:text-[15px]">
                {founder.bio.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Managing Directors: the second column sits lower. */}
        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-10 xl:gap-20">
          {directors.map((person, i) => (
            <article key={person.name} className={i % 2 ? 'md:mt-32' : ''}>
              <div data-anim="reveal" className="group relative overflow-hidden">
                <Portrait
                  photo={leadership.directors[i]}
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/70 to-transparent p-6 pt-28 text-white sm:p-8 sm:pt-32">
                  <p className="text-[10px] font-medium tracking-[0.22em] text-light-blue uppercase">
                    {person.role}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none xl:text-[44px]">
                    {person.name}
                  </h3>
                </div>
              </div>

              <div data-anim="up" className="mt-7 border-l-2 border-brand-blue pl-6">
                <p className="text-2xl font-light leading-snug text-brand-blue">{person.headline}</p>
                <div className="mt-4 space-y-4 text-sm font-light leading-relaxed text-muted sm:text-[15px]">
                  {person.bio.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
