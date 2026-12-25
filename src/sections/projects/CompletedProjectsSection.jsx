import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import ReraBadge from '../../components/ui/ReraBadge';
import ProjectArt from '../../components/ui/ProjectArt';
import { completedProjects } from '../../data/projects';

export default function CompletedProjectsSection() {
  return (
    <Section id="completed-projects" bg="cream" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="COMPLETED PROJECTS" title="DELIVERED." accentTitle="LIVED IN." stacked />
          <div data-anim="up" className="max-w-sm border-l-2 border-brand-blue pl-6">
            <p className="text-5xl font-light text-brand-blue">15+</p>
            <p className="mt-2 text-sm font-light leading-relaxed text-muted">
              Homes across Pune that families have been living in for years — the clearest proof of
              the promises we make.
            </p>
          </div>
        </div>

        {/* Every second card sits lower on wide screens. */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-12">
          {completedProjects.map((project, i) => (
            <li key={project.id} className={i % 2 ? 'lg:translate-y-12' : ''}>
              <article data-anim="reveal" className="group relative aspect-[2/3] overflow-hidden bg-navy">
                {project.image ? (
                  <img
                    src={project.image}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                    alt={project.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <>
                    <ProjectArt
                      seed={project.id}
                      className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-16 left-5 z-10 text-[9px] font-medium tracking-[0.18em] text-white/80 uppercase">
                      Illustration
                    </span>
                  </>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                <span aria-hidden="true" className="absolute top-4 left-5 font-display text-4xl font-bold text-white/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {project.badge && (
                  <span className="absolute top-0 right-0 bg-brand-blue px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-white uppercase">
                    {project.badge}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span aria-hidden="true" className="mb-4 block h-0.5 w-8 bg-light-blue transition-all duration-500 group-hover:w-full" />
                  <h3 className="font-display text-2xl font-bold uppercase leading-tight">{project.name}</h3>
                  <p className="mt-2 text-xs font-light text-white/80">{project.location}</p>
                  <p className="mt-2 text-[10px] font-medium tracking-[0.18em] text-light-blue uppercase">
                    {project.config}
                  </p>
                  <ReraBadge reraNumber={project.reraNumber} qrImage={project.qrImage} compact theme="dark" />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
