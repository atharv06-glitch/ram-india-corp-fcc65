import { useState } from 'react';
import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import Container from '../components/layout/Container';
import Section from '../components/layout/Section';
import SectionHeading from '../components/layout/SectionHeading';
import CareerForm from '../components/ui/CareerForm';
import { culture } from '../data/careers';
import { openings } from '../data/openings';

const body = 'text-sm font-light leading-relaxed text-muted sm:text-[15px]';

export default function Careers() {
  const [position, setPosition] = useState('');

  const apply = (title) => {
    setPosition(title);
    document.getElementById('submit-cv').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SiteLayout
      path="/careers"
      title="Careers | Ram India Corp"
      description="Life at Ram India Corp, current openings and how to submit your CV."
    >
      {() => (
        <>
          <div id="life">
          <PageHero eyebrow="LIFE AT RAM INDIA CORP" title="Building Together. Growing Together.">
            <p>
              At Ram India Corp, we believe that an organisation grows through the people who
              contribute to its journey.
            </p>
            <p>
              Every individual brings unique perspectives, skills and ideas that help us move
              forward. We strive to create a work environment built on collaboration, mutual
              respect, integrity and continuous learning. From sharing ideas to taking on new
              challenges, we encourage our people to contribute, grow and be part of something
              meaningful.
            </p>
          </PageHero>
          </div>

          <Section bg="cream" className="py-20 sm:py-24">
            <Container>
              <SectionHeading title="A CULTURE THAT MOVES" accentTitle="US FORWARD." />
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {culture.map((item) => (
                  <li data-anim="up" key={item.title} className="bg-white p-6">
                    <h3 className="font-display text-lg font-bold uppercase">{item.title}</h3>
                    <p className="mt-2 text-xs font-light leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
              <p data-anim="up" className={`mt-8 max-w-3xl ${body}`}>
                At Ram India Corp, every role contributes to a larger vision. Together, we work
                towards creating meaningful developments and building a stronger future.
              </p>
            </Container>
          </Section>

          <Section id="openings" bg="white" className="py-20 sm:py-24">
            <Container>
              <SectionHeading eyebrow="CURRENT OPENINGS" title="FIND YOUR NEXT" accentTitle="OPPORTUNITY." />
              <div data-anim="up" className={`mt-6 max-w-3xl space-y-4 ${body}`}>
                <p>
                  We are always looking for individuals who bring fresh perspectives, dedication
                  and a willingness to grow. Whether you are an experienced professional or someone
                  looking to take the next step in your career, explore opportunities to become part
                  of Ram India Corp.
                </p>
              </div>
              <a
                href="#positions"
                className="mt-6 inline-block bg-brand-blue px-6 py-3.5 text-xs font-medium tracking-[0.08em] text-white uppercase hover:bg-[#165896]"
              >
                Explore Opportunities
              </a>

              <div id="positions">
              {openings.length ? (
                <ul className="mt-10 grid gap-4 lg:grid-cols-2">
                  {openings.map((job) => (
                    <li key={job.title} className="bg-ice p-6">
                      <h3 className="text-xl font-normal text-ink">{job.title}</h3>
                      <p className="mt-2 text-xs text-muted">
                        {[job.department, job.experience, job.location, job.type].join(' · ')}
                      </p>
                      <details className="mt-4">
                        <summary className="cursor-pointer text-xs font-medium text-brand-blue">View Details</summary>
                        <p className={`mt-3 ${body}`}>{job.description}</p>
                      </details>
                      <button
                        type="button"
                        onClick={() => apply(job.title)}
                        className="mt-4 cursor-pointer bg-brand-blue px-5 py-3 text-xs font-medium text-white"
                      >
                        Apply Now
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-10 bg-ice p-6 text-sm text-ink">
                  There are no open positions listed at the moment.
                </p>
              )}
              </div>
              <p className={`mt-6 ${body}`}>
                No suitable opening at the moment? Share your profile with us through the Submit
                Your CV section. We would be happy to hear from you.
              </p>
            </Container>
          </Section>

          <Section id="submit-cv" bg="cream" className="py-20 sm:py-24">
            <Container className="grid gap-12 lg:grid-cols-2">
              <div>
                <SectionHeading eyebrow="SUBMIT YOUR CV" title="YOUR NEXT CHAPTER" accentTitle="COULD BEGIN HERE." />
                <div data-anim="up" className={`mt-6 space-y-4 ${body}`}>
                  <p>We believe the right people bring new ideas, fresh perspectives and opportunities for growth.</p>
                  <p>
                    Even if there isn’t a current opening that matches your profile, we welcome you
                    to share your details and resume with us.
                  </p>
                  <p>
                    Tell us a little about yourself, your experience and the opportunities you are
                    looking for. Our team will get in touch if a suitable opportunity arises.
                  </p>
                </div>
              </div>
              <div className="bg-white p-6 sm:p-10">
                <CareerForm position={position} onPositionChange={setPosition} />
              </div>
            </Container>
          </Section>

          <Section bg="blue" className="py-16 text-center sm:py-24">
            <Container className="max-w-3xl">
              <h2 data-anim="heading" className="font-display text-3xl font-bold uppercase sm:text-4xl">
                Build Your Future With Us.
              </h2>
              <p data-anim="up" className="mt-5 text-sm font-light text-white/85 sm:text-base">
                Be part of a team that believes in progress, collaboration and creating lasting value.
              </p>
              <a
                href="#openings"
                className="mt-8 inline-block bg-white px-6 py-3.5 text-xs font-medium tracking-[0.08em] text-navy uppercase hover:bg-light-blue"
              >
                Explore Career Opportunities
              </a>
            </Container>
          </Section>
        </>
      )}
    </SiteLayout>
  );
}
