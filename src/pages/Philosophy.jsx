import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import Container from '../components/layout/Container';
import Section from '../components/layout/Section';
import SectionHeading from '../components/layout/SectionHeading';
import { commitments, blueprint } from '../data/philosophy';

const body = 'text-sm font-light leading-relaxed text-muted sm:text-[15px]';

export default function Philosophy() {
  return (
    <SiteLayout
      path="/philosophy"
      title="Building Mindfully | Ram India Corp"
      description="Building Mindfully is how Ram India Corp thinks, plans and builds: mindful of people, the planet and the future."
    >
      {() => (
        <>
          <div id="our-philosophy">
          <PageHero eyebrow="OUR PHILOSOPHY" title="Building Mindfully">
            <p className="text-lg">Our Philosophy. Our Way of Building.</p>
            <p>
              At Ram India Corp, Building Mindfully is more than an approach to development. It is
              the philosophy that guides how we think, plan and build.
            </p>
            <p>
              We believe the true measure of a development lies not only in how well it is built,
              but in how thoughtfully it responds to life today and the world of tomorrow. It
              reflects our commitment to creating spaces that enhance everyday living, respect
              natural resources and remain relevant for generations to come.
            </p>
            <p>
              For us, building mindfully means looking beyond structures and considering the larger
              impact of every development — on the people who live in it, the planet we share and
              the future we shape. This is the thinking behind every space we create and the
              purpose that guides us forward.
            </p>
          </PageHero>
          </div>

          <Section id="approach" bg="cream" className="py-20 sm:py-24">
            <Container>
              <SectionHeading eyebrow="OUR APPROACH" title="GUIDED BY THREE" accentTitle="COMMITMENTS." />
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {commitments.map((item, i) => (
                  <article data-anim="up" key={item.title} className="bg-white p-8">
                    <p className="text-[10px] font-medium tracking-[0.2em] text-brand-blue uppercase">
                      0{i + 1} — {item.title}
                    </p>
                    <h3 className="mt-4 font-display text-xl font-bold uppercase">{item.headline}</h3>
                    <p className={`mt-3 ${body}`}>{item.text}</p>
                  </article>
                ))}
              </div>
            </Container>
          </Section>

          <Section id="green-blueprint" bg="white" className="py-20 sm:py-24">
            <Container>
              <SectionHeading eyebrow="THE GREEN BLUEPRINT" title="THOUGHTFUL PRACTICES." accentTitle="LASTING IMPACT." stacked />
              <div data-anim="up" className={`mt-6 max-w-3xl space-y-4 ${body}`}>
                <p>
                  At Ram India Corp, Building Mindfully translates into conscious decisions and
                  responsible practices across our developments.
                </p>
                <p>
                  The Green Blueprint brings together our approach to healthier spaces, responsible
                  resource utilisation and future-ready thinking. It reflects the practices we adopt
                  to support better living, reduce environmental impact and create lasting value.
                </p>
              </div>

              {blueprint.map((group, i) => (
                <div key={group.title} className="mt-16">
                  <div data-anim="up" className="max-w-3xl">
                    <p className="text-[10px] font-medium tracking-[0.2em] text-brand-blue uppercase">
                      0{i + 1} — {group.title}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-bold uppercase">{group.headline}</h3>
                    <p className={`mt-3 ${body}`}>{group.text}</p>
                  </div>
                  <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {group.practices.map(([title, text, impact]) => (
                      <li data-anim="up" key={title} className="flex flex-col bg-ice p-6">
                        <h4 className="text-lg font-normal text-ink">{title}</h4>
                        <p className="mt-2 mb-4 text-xs font-light leading-relaxed text-muted">{text}</p>
                        <p className="mt-auto border-t border-ink/10 pt-3 text-xs font-light leading-relaxed text-ink">
                          <span className="font-medium text-brand-blue">The Lasting Impact: </span>
                          {impact}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Container>
          </Section>

          <Section bg="blue" className="py-16 text-center sm:py-24">
            <Container className="max-w-3xl">
              <h2 data-anim="heading" className="font-display text-3xl font-bold uppercase sm:text-4xl">
                A Greener Approach. A Lasting Commitment.
              </h2>
              <div data-anim="up" className="mt-6 space-y-4 text-sm font-light leading-relaxed text-white/85 sm:text-base">
                <p>
                  From the spaces we create for people to the resources we conserve and the future
                  we prepare for, every decision reflects our belief in responsible development.
                </p>
                <p>
                  Green building is not simply about adopting sustainable practices. It is about
                  making thoughtful choices that improve everyday living, reduce environmental
                  impact and create enduring value.
                </p>
                <p className="font-medium text-white">
                  This is how our philosophy becomes practice. This is how we are Building Mindfully.
                </p>
              </div>
            </Container>
          </Section>
        </>
      )}
    </SiteLayout>
  );
}
