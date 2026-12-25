import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import ReraBadge from '../../components/ui/ReraBadge';
import { completedProjects } from '../../data/projects';

// A project gets a photo card only if its picture is its own; the data reuses
// some images as stand-ins, and those projects are listed without one.
const showcase = completedProjects.filter(
  (p, i) => p.image && completedProjects.findIndex((other) => other.image === p.image) === i
);
const others = completedProjects.filter((p) => !showcase.includes(p));
const number = (i) => String(i + 1).padStart(2, '0');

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

        {/* Photo cards; every second one sits lower on wide screens. */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-12">
          {showcase.map((project, i) => (
            <li key={project.id} className={i % 2 ? 'lg:translate-y-12' : ''}>
              <article data-anim="reveal" className="group relative aspect-[2/3] overflow-hidden bg-navy">
                <img
                  src={project.image}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  alt={project.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                <span aria-hidden="true" className="absolute top-4 left-5 font-display text-4xl font-bold text-white/70">
                  {number(i)}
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

        {/* The rest, as an index. */}
        <div className="mt-16 bg-brand-blue p-6 text-white sm:p-10 xl:p-14">
          <h3 data-anim="up" className="font-display text-2xl font-bold uppercase">
            More Addresses
          </h3>
          <ul className="mt-6 grid gap-x-12 lg:grid-cols-2">
            {others.map((project, i) => (
              <li
                data-anim="up"
                key={project.id}
                className="group flex items-start gap-5 border-t border-white/25 py-5 transition-colors hover:border-white"
              >
                <span className="pt-1 text-xs font-medium text-white/60">{number(showcase.length + i)}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-xl font-light uppercase transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">
                      {project.name}
                    </h4>
                    {project.badge && (
                      <span className="bg-white px-2 py-1 text-[9px] font-medium tracking-[0.14em] text-navy uppercase">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs font-light text-white/75">
                    {project.location} · {project.config}
                  </p>
                  <ReraBadge reraNumber={project.reraNumber} qrImage={project.qrImage} compact theme="dark" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
