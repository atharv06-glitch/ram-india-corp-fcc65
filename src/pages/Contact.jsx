import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import ContactSection from '../sections/home/ContactSection';

export default function Contact() {
  return (
    <SiteLayout
      path="/contact-us"
      title="Contact Us | Ram India Corp"
      description="Call, email, visit or send an enquiry to Ram India Corp in Bibwewadi, Pune."
    >
      {() => (
        <>
          <PageHero eyebrow="CONTACT US" title="Get in Touch." />
          <ContactSection />
        </>
      )}
    </SiteLayout>
  );
}
