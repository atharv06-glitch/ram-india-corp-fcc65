import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import Container from '../components/layout/Container';
import RegisterForm from '../components/ui/RegisterForm';
import { registrations } from '../data/register';

export default function Register() {
  return (
    <SiteLayout
      path="/register-with-us"
      title="Register With Us | Ram India Corp"
      description="Register with Ram India Corp as a channel partner, land owner, housing society or vendor."
    >
      {() => (
        <>
          <PageHero eyebrow="PARTNER WITH US" title="Register With Us." />
          <div id="register">
            {registrations.map((item, i) => (
              <section key={item.id} id={item.id} className={`py-16 sm:py-20 ${i % 2 ? 'bg-white' : 'bg-cream'}`}>
                <Container className="max-w-4xl">
                  <h2 className="mb-8 font-display text-2xl font-bold uppercase text-ink sm:text-3xl">
                    {item.title}
                  </h2>
                  <RegisterForm form={item.form} fields={item.fields} />
                </Container>
              </section>
            ))}
          </div>
        </>
      )}
    </SiteLayout>
  );
}
