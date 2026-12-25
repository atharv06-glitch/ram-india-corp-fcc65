import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';
import ProjectsSection from '../sections/home/ProjectsSection';
import CompletedProjectsSection from '../sections/projects/CompletedProjectsSection';

export default function Projects() {
  return (
    <SiteLayout
      path="/projects"
      title="Projects | Ram India Corp"
      description="Ongoing and completed residential and commercial projects by Ram India Corp in Pune."
    >
      {(openEnquiry) => (
        <>
          <PageHero eyebrow="OUR PROJECTS" title="Addresses Across Pune." />

          {/* The Projects menu links jump to these two sections. */}
          <div id="ongoing">
            <ProjectsSection onOpenEnquiry={openEnquiry} showViewAll={false} />
          </div>
          <div id="completed">
            <CompletedProjectsSection />
          </div>
        </>
      )}
    </SiteLayout>
  );
}
