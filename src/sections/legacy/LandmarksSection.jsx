import { ArrowRight } from 'lucide-react';
import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import { completedProjects, featuredProject, projectList } from '../../data/projects';

const completed = (id) => completedProjects.find((p) => p.id === id);
const swastika = projectList.find((p) => p.id === 'swastika');

const landmarks = [
  { year: '2007', name: 'Green Divine', note: 'Our full-scale real estate debut.', photo: completed('green-divine'), href: '/projects#completed' },
  { year: '2010', name: 'Unnati Heritage', note: 'Sold out in four hours.', photo: completed('unnati-heritage'), href: '/projects#completed' },
  { year: '2023', name: 'Swastika Tower', note: 'A new milestone in Bibwewadi.', photo: { ...swastika, src: swastika.image }, href: '/projects/swastika' },
  { year: '2025', name: 'Palm Drive', note: '2 & 3 BHK homes in Kharadi.', photo: featuredProject.gallery[0], href: '/projects/palm-drive' },
];

export default function LandmarksSection() {
  return (
    <Section id="landmarks" bg="ice" className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="LANDMARK ADDRESSES" title="MILESTONES YOU" accentTitle="CAN LIVE IN." />

        <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {landmarks.map(({ year, name, note, photo, href }) => (
            <li data-anim="up" key={name}>
              <a href={href} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-navy">
                  <img
                    src={photo.src || photo.image}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    alt={photo.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute bottom-0 left-0 bg-brand-blue px-4 py-2 font-display text-2xl font-bold text-white">
                    {year}
                  </span>
                </div>
                <h3 className="mt-5 flex items-center justify-between gap-3 font-display text-xl font-bold uppercase text-ink group-hover:text-brand-blue">
                  {name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </h3>
                <p className="mt-2 text-sm font-light text-muted">{note}</p>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
