import { ArrowRight, MapPin } from 'lucide-react';
import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import Container from '../components/layout/Container';
import Section from '../components/layout/Section';
import ReraBadge from '../components/ui/ReraBadge';
import { projectPages } from '../data/projectPages';

export default function ProjectDetail({ slug }) {
  const project = projectPages[slug];

  return (
    <SiteLayout
      path={`/projects/${slug}`}
      title={`${project.name}, ${project.location} | Ram India Corp`}
      description={project.description}
    >
      {(openEnquiry) => (
        <>
          <PageHero eyebrow={project.location} title={project.name}>
            <p>{project.description}</p>
          </PageHero>

          <Section bg="cream" className="py-20 sm:py-24">
            <Container className="grid items-start gap-12 lg:grid-cols-2">
              <img
                src={project.image.src}
                srcSet={project.image.srcSet}
                sizes="(max-width: 1024px) 100vw, 50vw"
                width={project.image.width}
                height={project.image.height}
                alt={project.image.alt}
                className="w-full object-cover"
              />
              <div>
                <h2 className="font-display text-3xl font-bold uppercase text-ink">{project.headline}</h2>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-light text-muted">
                  <MapPin className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  {project.location}
                </p>
                <dl className="mt-8 divide-y divide-ink/10 border-t border-b border-ink/10 text-sm">
                  {project.facts.map(([term, value]) => (
                    <div key={term} className="flex justify-between gap-4 py-4">
                      <dt className="font-light text-muted">{term}</dt>
                      <dd className="text-right font-medium text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4">
                  <ReraBadge reraNumber={project.reraNumber} qrImage={project.qrImage} />
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiry({ project: project.enquiry, source: `${project.name} page` })}
                  className="mt-8 inline-flex cursor-pointer items-center gap-3 bg-brand-blue px-7 py-4 text-xs font-medium text-white hover:bg-[#165896]"
                >
                  Enquire about {project.name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Container>
          </Section>
        </>
      )}
    </SiteLayout>
  );
}
