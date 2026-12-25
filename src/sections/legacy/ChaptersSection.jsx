import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';

const chapters = [
  {
    years: '1990 – 2003',
    title: 'Trading Roots',
    text: 'Our journey began with an oil trading depot, followed by our entry into personal care.',
    points: ['1990 — Oil trading depot', '1993 — Paramount Hair Oil', '2003 — Two business awards'],
  },
  {
    years: '2006 – 2019',
    title: 'Building Homes',
    text: 'A strategic entry into real estate grew into residential developments across Pune.',
    points: ['2007 — Green Divine', '2010 — Unnati Heritage', '2019 — Green Hive Plus'],
  },
  {
    years: '2023 – Today',
    title: 'Building Mindfully',
    text: 'New landmarks, shaped with a more conscious and forward-looking approach.',
    points: ['2023 — Swastika Tower', '2025 — Palm Drive', 'Today — Building Mindfully'],
  },
];

export default function ChaptersSection() {
  return (
    <Section id="chapters" bg="cream" className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="HOW WE GREW" title="THREE CHAPTERS," accentTitle="ONE LEGACY." />

        <ol className="mt-12 grid gap-5 lg:grid-cols-3">
          {chapters.map((chapter, i) => (
            <li
              data-anim="up"
              key={chapter.title}
              className="group flex flex-col bg-white p-8 transition-colors duration-300 hover:bg-brand-blue hover:text-white xl:p-10"
            >
              <span className="font-display text-6xl font-bold text-brand-blue/25 group-hover:text-white/40">
                0{i + 1}
              </span>
              <p className="mt-8 text-[11px] font-medium tracking-[0.22em] text-brand-blue uppercase group-hover:text-white/80">
                {chapter.years}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase">{chapter.title}</h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-muted group-hover:text-white/85">
                {chapter.text}
              </p>
              <ul className="mt-8 divide-y divide-ink/10 border-t border-ink/10 text-sm group-hover:divide-white/25 group-hover:border-white/25">
                {chapter.points.map((point) => (
                  <li key={point} className="py-3 font-light">
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
