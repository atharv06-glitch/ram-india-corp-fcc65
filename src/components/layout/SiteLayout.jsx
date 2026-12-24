import { useState, useCallback } from 'react';
import { Head } from 'vite-react-ssg';
import Header from './Header';
import Footer from './Footer';
import FloatingActions from '../ui/FloatingActions';
import Modal from '../ui/Modal';
import EnquiryForm from '../ui/EnquiryForm';
import { enquiryProjects } from '../../data/projects';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

/**
 * Header, footer and enquiry modal shared by every page.
 * `children` is a function that receives `openEnquiry`.
 */
export default function SiteLayout({ path, title, description, children }) {
  useScrollAnimations();

  const [modalState, setModalState] = useState({
    isOpen: false,
    project: enquiryProjects[0],
    scheduleVisit: false,
    source: 'Modal',
  });

  const openEnquiry = useCallback((opts = {}) => {
    setModalState({
      isOpen: true,
      project: opts.project || enquiryProjects[0],
      scheduleVisit: Boolean(opts.scheduleVisit),
      source: opts.source || 'Modal',
    });
  }, []);

  const closeEnquiry = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Head>
        {title && <title>{title}</title>}
        {description && <meta name="description" content={description} />}
        <link rel="canonical" href={`https://ramindiacorp.com${path}`} />
      </Head>

      <Header onOpenEnquiry={openEnquiry} />

      <main>{children(openEnquiry)}</main>

      <Footer />

      <FloatingActions onOpenEnquiry={openEnquiry} />

      <Modal isOpen={modalState.isOpen} onClose={closeEnquiry} title="Enquire Now">
        <p className="text-[11px] font-medium tracking-[0.22em] text-brand-blue uppercase">
          ENQUIRE NOW
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-[0.04em] uppercase leading-tight text-ink">
          TELL US WHAT YOU&apos;RE LOOKING FOR.
        </h3>
        <p className="mt-2 mb-6 text-sm font-light text-muted">
          Our team will call you back to share brochures, floor plans and site-visit slots.
        </p>
        <EnquiryForm
          initialProject={modalState.project}
          initialScheduleVisit={modalState.scheduleVisit}
          source={modalState.source}
        />
      </Modal>
    </div>
  );
}
