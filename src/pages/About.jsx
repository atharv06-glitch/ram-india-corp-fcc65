import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import Container from '../components/layout/Container';
import Section from '../components/layout/Section';
import SectionHeading from '../components/layout/SectionHeading';
import WhyRicSection from '../sections/home/WhyRicSection';
import JourneySection from '../sections/home/JourneySection';
import StatsSection from '../sections/home/StatsSection';
import { coreValues, people, awards } from '../data/about';
import { leadership } from '../data/team';

const body = 'text-sm font-light leading-relaxed text-muted sm:text-[15px]';

export default function About() {
  const portraits = [leadership.founder, ...leadership.directors];

  return (
    <SiteLayout
      path="/about"
      title="About Us | Ram India Corp"
      description="Our story, leadership and legacy: Ram India Corp's journey from 1990 to Pune's real estate landscape."
    >
      {() => (
        <>
          <PageHero eyebrow="OUR STORY" title="Every Legacy Begins with a Vision.">
            <p>
              Since 1990, Ram India Corp has evolved with a clear understanding of how spaces
              influence the way people live, work and grow.
            </p>
            <p>
              What began as a trading venture gradually expanded into real estate, with a vision to
              create developments that bring together thoughtful planning, functionality and
              enduring quality.
            </p>
          </PageHero>

          <Section id="overview" bg="cream" className="py-20 sm:py-24">
            <Container className="grid gap-12 lg:grid-cols-2">
              <div data-anim="up">
                <SectionHeading eyebrow="COMPANY OVERVIEW" />
                <div className={`space-y-4 ${body}`}>
                  <p>
                    Our journey began in 1990 with a trading depot. In 2006, we entered the real
                    estate sector through collaborative partnerships, marking an important chapter
                    in our growth.
                  </p>
                  <p>
                    Since then, we have developed residential and mixed-use projects across Pune,
                    continuously evolving our approach to meet the changing aspirations of
                    homebuyers.
                  </p>
                  <p>
                    Today, Ram India Corp continues to build on its experience while embracing a
                    more conscious and forward-looking approach to development.
                  </p>
                </div>
              </div>
              <div className="space-y-10">
                <div data-anim="up">
                  <SectionHeading eyebrow="VISION" />
                  <p className="text-xl font-light leading-snug text-ink">
                    To become a benchmark for conscious real estate development by creating
                    healthier, smarter and more sustainable environments for future generations.
                  </p>
                </div>
                <div data-anim="up">
                  <SectionHeading eyebrow="MISSION" />
                  <p className="text-xl font-light leading-snug text-ink">
                    To integrate human well-being, resource efficiency, intelligent planning and
                    enduring craftsmanship into every development, while consistently delivering
                    trust, transparency and long-term value.
                  </p>
                </div>
              </div>
            </Container>
          </Section>

          <Section id="values" bg="ice" className="py-20 sm:py-24">
            <Container>
              <SectionHeading eyebrow="CORE VALUES" title="WHAT WE" accentTitle="STAND FOR." />
              <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {coreValues.map((value, i) => (
                  <li data-anim="up" key={value.title} className="bg-white p-6">
                    <span className="text-xs font-medium text-brand-blue">0{i + 1}</span>
                    <h3 className="mt-3 font-display text-lg font-bold uppercase">{value.title}</h3>
                    <p className="mt-2 text-xs font-light leading-relaxed text-muted">{value.text}</p>
                  </li>
                ))}
              </ol>
            </Container>
          </Section>

          <WhyRicSection />

          <Section id="leadership" bg="cream" className="py-20 sm:py-24">
            <Container>
              <SectionHeading eyebrow="LEADERSHIP" title="THE PEOPLE BEHIND" accentTitle="THE VISION." />
              <div className="mt-12 space-y-16">
                {people.map((person, i) => {
                  const photo = portraits[i];
                  return (
                    <article key={person.name} className="grid items-start gap-8 lg:grid-cols-[360px_1fr] lg:gap-16">
                      <img
                        data-anim="reveal"
                        src={photo.image}
                        srcSet={photo.srcSet}
                        sizes="(max-width: 1024px) 100vw, 360px"
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        alt={photo.alt}
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                      <div data-anim="up" className="max-w-2xl">
                        <p className="text-[10px] font-medium tracking-[0.18em] text-brand-blue uppercase">
                          {person.role}
                        </p>
                        <h3 className="mt-2 text-2xl font-light text-ink">{person.name}</h3>
                        <p className="mt-4 font-display text-xl font-bold uppercase text-brand-blue">
                          {person.headline}
                        </p>
                        <div className={`mt-4 space-y-4 ${body}`}>
                          {person.bio.map((text) => (
                            <p key={text}>{text}</p>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </Container>
          </Section>

          <div id="legacy">
            <JourneySection showTimeline />
          </div>

          <StatsSection />

          <Section id="awards" bg="white" className="py-20 sm:py-24">
            <Container>
              <SectionHeading eyebrow="AWARDS & RECOGNITION" title="RECOGNITION THAT REFLECTS" accentTitle="OUR JOURNEY." />
              <p data-anim="up" className={`mt-5 ${body}`}>
                Every recognition represents the dedication, effort and commitment behind our growth.
              </p>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                {awards.map((award) => (
                  <li data-anim="up" key={award.name} className="bg-ice p-8">
                    <span className="text-4xl font-light text-brand-blue">{award.year}</span>
                    <h3 className="mt-4 font-display text-lg font-bold uppercase">{award.name}</h3>
                    <p className={`mt-2 ${body}`}>{award.text}</p>
                  </li>
                ))}
              </ul>
            </Container>
          </Section>
        </>
      )}
    </SiteLayout>
  );
}
