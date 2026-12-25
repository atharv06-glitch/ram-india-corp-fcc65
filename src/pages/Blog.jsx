import SiteLayout from '../components/layout/SiteLayout';
import PageHero from '../components/layout/PageHero';

export default function Blog() {
  return (
    <SiteLayout path="/blog" title="Blog | Ram India Corp">
      {() => (
        <PageHero eyebrow="BLOG" title="Blog.">
          <p>No posts yet.</p>
        </PageHero>
      )}
    </SiteLayout>
  );
}
