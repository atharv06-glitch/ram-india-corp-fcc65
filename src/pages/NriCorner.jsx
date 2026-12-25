import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import Container from '../components/layout/Container';
import Section from '../components/layout/Section';
import SectionHeading from '../components/layout/SectionHeading';
import * as nri from '../data/nri';

const body = 'text-sm font-light leading-relaxed text-muted sm:text-[15px]';
const subhead = 'font-display text-xl font-bold uppercase text-ink';
const button = 'cursor-pointer px-6 py-3.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors';

function Cards({ items, className = 'lg:grid-cols-4', card = 'bg-white' }) {
  return (
    <ul className={`mt-8 grid gap-4 sm:grid-cols-2 ${className}`}>
      {items.map(([title, text]) => (
        <li data-anim="up" key={title} className={`p-6 ${card}`}>
          <h4 className="text-lg font-normal text-ink">{title}</h4>
          <p className="mt-2 text-xs font-light leading-relaxed text-muted">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function NriCorner() {
  return (
    <SiteLayout
      path="/nri-corner"
      title="NRI Corner | Ram India Corp"
      description="A guide for NRIs and OCIs buying property in Pune: eligibility, payments, Power of Attorney, documents and FAQs."
    >
      {(openEnquiry) => (
        <>
          <div id="home-in-pune">
          <PageHero eyebrow="NRI CORNER" title="Your Home in Pune, Wherever You Are.">
            <p>Distance should not keep you away from the place you call home.</p>
            <p>
              At Ram India Corp, we invite Non-Resident Indians to explore property ownership in
              India with confidence and convenience.
            </p>
            <p>
              Whether you are looking for a home for your family, a place to return to or a real
              estate investment, we aim to make your property-buying journey simple, transparent
              and well-guided. From exploring projects and virtual property tours to documentation
              and purchase assistance, our team is here to support you at every step.
            </p>
          </PageHero>
          </div>

          <Section bg="cream" className="py-20 sm:py-24">
            <Container>
              <SectionHeading title="A SEAMLESS BUYING EXPERIENCE," accentTitle="WHEREVER YOU ARE." />
              <Cards items={nri.services} />
            </Container>
          </Section>

          <Section id="buying-guide" bg="white" className="py-20 sm:py-24">
            <Container>
              <SectionHeading eyebrow="NRI PROPERTY BUYING GUIDE" title="MAKING PROPERTY OWNERSHIP IN INDIA" accentTitle="EASIER TO UNDERSTAND." />
              <p data-anim="up" className={`mt-6 max-w-3xl ${body}`}>
                Buying property in India while living overseas may involve additional
                documentation, banking procedures and regulatory requirements. We bring together
                essential information to help you understand the process and make informed
                decisions.
              </p>

              <div className="mt-14">
                <h3 className={subhead}>Who Can Purchase Property in India?</h3>
                <p className={`mt-2 ${body}`}>Under applicable Indian foreign exchange regulations:</p>
                <Cards items={nri.buyers} className="lg:grid-cols-2" card="bg-ice" />
                <p className={`mt-4 ${body}`}>
                  Eligible NRIs and OCIs can generally purchase residential and commercial
                  properties in India, subject to applicable regulations. Agricultural land,
                  plantation property and farmhouses are subject to restrictions.
                </p>
              </div>

              <div className="mt-14">
                <h3 className={subhead}>How Can You Make Property Payments?</h3>
                <p className={`mt-2 ${body}`}>
                  Property payments must follow applicable Indian banking and foreign exchange
                  regulations. Common permitted payment channels include:
                </p>
                <ul className="mt-8 grid gap-4 lg:grid-cols-3">
                  {nri.accounts.map(([name, full, text]) => (
                    <li data-anim="up" key={name} className="bg-ice p-6">
                      <h4 className="text-lg font-normal text-ink">{name}</h4>
                      <p className="mt-1 text-[10px] font-medium tracking-[0.14em] text-brand-blue uppercase">{full}</p>
                      <p className="mt-3 text-xs font-light leading-relaxed text-muted">{text}</p>
                    </li>
                  ))}
                </ul>
                <p className={`mt-4 ${body}`}>
                  Payments are generally made through permitted banking channels, subject to
                  applicable regulations and transaction requirements.
                </p>
              </div>

              <div className="mt-14 max-w-3xl">
                <h3 className={subhead}>Do You Need a Power of Attorney?</h3>
                <div className={`mt-3 space-y-4 ${body}`}>
                  <p>
                    A Power of Attorney (POA) can help simplify property-related formalities when
                    you are unable to be physically present in India. An authorised representative
                    may assist with specified activities such as documentation, registration and
                    other property-related procedures, depending on the powers granted.
                  </p>
                  <p>
                    The POA must meet applicable legal and registration requirements. We recommend
                    consulting a qualified legal professional before executing one.
                  </p>
                </div>
              </div>

              <div className="mt-14">
                <h3 className={subhead}>Documents Required for NRI Property Purchase</h3>
                <p className={`mt-2 ${body}`}>
                  The documents may vary depending on your residential status, transaction and
                  property requirements. Commonly required documents include:
                </p>
                <Cards items={nri.documents} className="lg:grid-cols-3" card="bg-ice" />
              </div>

              <div className="mt-14 max-w-3xl">
                <h3 className={subhead}>Frequently Asked Questions</h3>
                <div className="mt-6 divide-y divide-ink/10 border-t border-b border-ink/10">
                  {nri.faqs.map(([question, answer]) => (
                    <details key={question} className="py-4">
                      <summary className="cursor-pointer text-base font-normal text-ink">{question}</summary>
                      <p className={`mt-3 ${body}`}>{answer}</p>
                    </details>
                  ))}
                </div>
                <p className="mt-6 text-xs font-light italic leading-relaxed text-muted">
                  Note: The information above is for general guidance and is not legal, tax or
                  financial advice. Property ownership, payment and documentation requirements are
                  subject to applicable FEMA, RBI and other Indian laws. Buyers should verify their
                  eligibility and requirements with authorised banks and qualified legal and tax
                  professionals before proceeding.
                </p>
              </div>
            </Container>
          </Section>

          <Section id="why-us" bg="ice" className="py-20 sm:py-24">
            <Container>
              <SectionHeading eyebrow="WHY RAM INDIA CORP" title="A TRUSTED NAME." accentTitle="A THOUGHTFUL APPROACH TO EVERY HOME." />
              <div data-anim="up" className={`mt-6 max-w-3xl space-y-4 ${body}`}>
                <p>
                  Choosing the right developer is an important part of your property-buying
                  journey, especially when you are purchasing from overseas.
                </p>
                <p>
                  At Ram India Corp, our experience, transparent approach and understanding of
                  homebuyers’ needs guide us in making the process more convenient and reassuring.
                </p>
              </div>
              <h3 className={`mt-12 ${subhead}`}>Why Choose Ram India Corp?</h3>
              <Cards items={nri.reasons} className="lg:grid-cols-5" />

              <div className="mt-16">
                <h3 className={subhead}>Why Pune? A City to Come Home To. A City to Invest In.</h3>
                <div className={`mt-4 max-w-3xl space-y-4 ${body}`}>
                  <p>
                    Pune brings together educational institutions, established IT and business
                    hubs, growing infrastructure and a strong residential ecosystem.
                  </p>
                  <p>
                    For NRIs considering a home in India, Pune offers an opportunity to reconnect
                    with the city while exploring its evolving real estate landscape.
                  </p>
                </div>
                <Cards items={nri.whyPune} />
              </div>
            </Container>
          </Section>

          <Section bg="blue" className="py-16 text-center sm:py-24">
            <Container className="max-w-3xl">
              <h2 data-anim="heading" className="font-display text-3xl font-bold uppercase sm:text-4xl">
                A Home in India. A Connection That Lasts.
              </h2>
              <p data-anim="up" className="mt-5 text-sm font-light leading-relaxed text-white/85 sm:text-base">
                Wherever life takes you, your connection with home remains. Let us help you explore
                the right property in Pune and make your journey towards owning a home in India
                more convenient.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href="/projects" className={`${button} bg-white text-navy hover:bg-light-blue`}>
                  Explore Our Projects
                </a>
                <button
                  type="button"
                  onClick={() => openEnquiry({ source: 'NRI Desk' })}
                  className={`${button} border border-white/50 text-white hover:bg-white/10`}
                >
                  Talk to Our NRI Desk
                </button>
              </div>
            </Container>
          </Section>
        </>
      )}
    </SiteLayout>
  );
}
