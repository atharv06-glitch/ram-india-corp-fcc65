import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import Container from '../components/layout/Container';
import Section from '../components/layout/Section';
import SectionHeading from '../components/layout/SectionHeading';
import JourneySection from '../sections/home/JourneySection';
import StatsSection from '../sections/home/StatsSection';
import ChaptersSection from '../sections/legacy/ChaptersSection';
import LandmarksSection from '../sections/legacy/LandmarksSection';
import { awards } from '../data/about';

const body = 'text-sm font-light leading-relaxed text-muted sm:text-[15px]';

export default function Legacy() {
  return (
    <SiteLayout
      path="/the-legacy"
      title="The Legacy | Ram India Corp"
      description="Ram India Corp's journey from 1990 to Pune's skyline, with its milestones, awards and recognition."
    >
      {() => (
        <>
          <PageHero eyebrow="OUR LEGACY" title="A Journey Defined by Milestones.">
            <p>
              Every milestone represents a step forward. Our journey reflects years of experience,
              business evolution and achievements that have shaped Ram India Corp.
            </p>
            <p>Explore the moments that have contributed to our growth.</p>
          </PageHero>

          <ChaptersSection />
          <JourneySection showTimeline />
          <div className="bg-cream pt-20 text-ink sm:pt-24">
            <Container>
              <SectionHeading title="MORE THAN MILESTONES." accentTitle="A LEGACY OF PROGRESS." stacked />
            </Container>
          </div>
          <StatsSection />

          <LandmarksSection />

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
