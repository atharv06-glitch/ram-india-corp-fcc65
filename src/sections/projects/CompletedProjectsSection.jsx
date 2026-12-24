import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import ReraBadge from '../../components/ui/ReraBadge';
import { completedProjects } from '../../data/projects';

export default function CompletedProjectsSection() {
  return (
    <Section id="completed-projects" bg="white" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="COMPLETED PROJECTS" title="DELIVERED." accentTitle="LIVED IN." stacked />
          <p className="max-w-sm text-sm font-light leading-relaxed text-muted">
            Homes across Pune that families have been living in for years — the clearest proof of
            the promises we make.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {completedProjects.map((project) => (
            <li key={project.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-brand-blue">
                {project.isLogoBlock ? (
                  <div className="flex h-full w-full items-center justify-center p-6 text-center">
                    <span className="text-4xl font-light text-white">{project.logoText}</span>
                  </div>
                ) : (
                  <img
                    src={project.image}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                    alt={project.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                {project.badge && (
                  <span className="absolute top-0 right-0 bg-white px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-ink uppercase">
                    {project.badge}
                  </span>
                )}
              </div>
              <div className="border-b border-ink/10 py-4">
                <h3 className="font-display text-xl font-bold text-ink uppercase">{project.name}</h3>
                <p className="mt-1 text-sm font-light text-muted">{project.location}</p>
                <p className="mt-2 text-[10px] font-medium tracking-[0.14em] text-brand-blue uppercase">
                  {project.config}
                </p>
                <div className="mt-2">
                  <ReraBadge reraNumber={project.reraNumber} qrImage={project.qrImage} compact />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
