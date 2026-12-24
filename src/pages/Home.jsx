import SiteLayout from '../components/layout/SiteLayout';
import HeroSection from '../sections/home/HeroSection';
import WhoWeAreSection from '../sections/home/WhoWeAreSection';
import StatsSection from '../sections/home/StatsSection';
import ProjectsSection from '../sections/home/ProjectsSection';
import QuoteBannerSection from '../sections/home/QuoteBannerSection';
import PhilosophySection from '../sections/home/PhilosophySection';
import LivingSection from '../sections/home/LivingSection';
import JourneySection from '../sections/home/JourneySection';
import LeadershipSection from '../sections/home/LeadershipSection';
import ContactSection from '../sections/home/ContactSection';
import { site } from '../data/site';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Ram India Corp',
      url: 'https://ramindiacorp.com/',
      logo: 'https://ramindiacorp.com/favicon.svg',
      telephone: site.phone,
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'C.T.S. No. 860, 862/1 & 2, Bibwewadi',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411037',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'RealEstateAgent',
      name: 'Ram India Corp',
      url: 'https://ramindiacorp.com/',
      image: 'https://ramindiacorp.com/images/hero-r-hand.webp',
      telephone: site.phone,
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'C.T.S. No. 860, 862/1 & 2, Bibwewadi',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411037',
        addressCountry: 'IN',
      },
    },
  ],
};

export default function Home() {
  return (
    <SiteLayout path="/">
      {(openEnquiry) => (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <HeroSection onOpenEnquiry={openEnquiry} />
          <WhoWeAreSection />
          <StatsSection />
          <ProjectsSection onOpenEnquiry={openEnquiry} />
          <QuoteBannerSection />
          <PhilosophySection />
          <LivingSection />
          <JourneySection />
          <LeadershipSection />
          <ContactSection />
        </>
      )}
    </SiteLayout>
  );
}
