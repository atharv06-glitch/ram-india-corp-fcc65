import { useEffect, useState } from 'react';
import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import ProjectsSection from '../sections/home/ProjectsSection';
import CompletedProjectsSection from '../sections/projects/CompletedProjectsSection';

const tabs = ['Ongoing', 'Completed'];

export default function Projects() {
  const [active, setActive] = useState('Ongoing');

  // /projects#completed opens the Completed tab, including via same-page links.
  useEffect(() => {
    const sync = () => {
      const completed = window.location.hash === '#completed';
      setActive(completed ? 'Completed' : 'Ongoing');
      if (completed) document.getElementById('tab-completed').scrollIntoView();
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const select = (tab) => {
    setActive(tab);
    window.history.replaceState(null, '', tab === 'Completed' ? '#completed' : window.location.pathname);
  };

  return (
    <SiteLayout
      path="/projects"
      title="Projects | Ram India Corp"
      description="Ongoing and completed residential and commercial projects by Ram India Corp in Pune."
    >
      {(openEnquiry) => (
        <>
          <PageHero eyebrow="OUR PROJECTS" title="Addresses Across Pune." />

          <div role="tablist" aria-label="Project status" className="flex justify-center gap-2 bg-white pt-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`tab-${tab.toLowerCase()}`}
                aria-selected={active === tab}
                aria-controls={`panel-${tab.toLowerCase()}`}
                onClick={() => select(tab)}
                className={`scroll-mt-32 cursor-pointer border px-8 py-3 text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                  active === tab
                    ? 'border-brand-blue bg-brand-blue text-white'
                    : 'border-ink/15 text-ink hover:border-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div role="tabpanel" id="panel-ongoing" aria-labelledby="tab-ongoing" hidden={active !== 'Ongoing'}>
            <ProjectsSection onOpenEnquiry={openEnquiry} showViewAll={false} />
          </div>
          <div role="tabpanel" id="panel-completed" aria-labelledby="tab-completed" hidden={active !== 'Completed'}>
            <CompletedProjectsSection />
          </div>
        </>
      )}
    </SiteLayout>
  );
}
