import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';

export default function LeadershipSection() {
  return (
    <Section id="leadership" bg="cream" className="py-24 sm:py-32 xl:py-40">
      <Container>
        <figure className="mx-auto max-w-5xl text-center">
          <span aria-hidden="true" className="block font-display text-[110px] font-bold leading-[0.6] text-brand-blue sm:text-[150px]">
            &ldquo;
          </span>
          <blockquote data-anim="up" className="mt-2 text-2xl font-light leading-snug text-ink sm:text-[34px] xl:text-[44px] xl:leading-[56px]">
            Trust has always been our foundation. Building Mindfully is its natural evolution —{' '}
            <span className="font-normal text-brand-blue">
              a commitment to thoughtful development and a better tomorrow.
            </span>
          </blockquote>
          <figcaption data-anim="up" className="mt-10">
            <span data-anim="line" aria-hidden="true" className="mx-auto mb-5 block h-px w-12 bg-brand-blue" />
            <span className="block font-display text-lg font-bold tracking-[0.08em] text-ink uppercase">
              Vikram Agarwal
            </span>
            <span className="mt-1 block text-[11px] font-medium tracking-[0.22em] text-muted uppercase">
              Founder &amp; Chairman
            </span>
          </figcaption>
        </figure>
      </Container>
    </Section>
  );
}
