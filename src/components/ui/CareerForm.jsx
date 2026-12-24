import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { site } from '../../data/site';

// Netlify rejects submissions over 8 MB, form fields included.
const MAX_RESUME_BYTES = 7 * 1024 * 1024;

const fields = [
  { name: 'full_name', label: 'Full Name', autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email' },
  { name: 'mobile', label: 'Mobile Number', type: 'tel', autoComplete: 'tel' },
  { name: 'position', label: 'Position / Area of Interest' },
  { name: 'experience', label: 'Years of Experience', inputMode: 'numeric' },
  { name: 'current_location', label: 'Current Location' },
];

const input = 'mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-sm text-ink focus:border-brand-blue focus:outline-none';
const label = 'text-[10px] font-medium tracking-[0.18em] text-muted uppercase';

/** CV submission, received by Netlify Forms (which accepts file uploads). */
export default function CareerForm({ position, onPositionChange }) {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const resume = form.elements.resume.files[0];

    if (!/\.(pdf|docx?)$/i.test(resume.name) || resume.size > MAX_RESUME_BYTES) {
      setError('Please attach a PDF, DOC or DOCX file of up to 7 MB.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/', { method: 'POST', body: new FormData(form) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
    } catch {
      setError(`We could not send your application. Please email your CV to ${site.email}.`);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p role="status" className="border border-emerald-200 bg-emerald-50/70 p-6 text-sm text-ink">
        Thank you. Your CV has been submitted. Our team will get in touch if a suitable opportunity
        arises.
      </p>
    );
  }

  return (
    <form name="career-application" method="POST" data-netlify="true" netlify-honeypot="bot-field" encType="multipart/form-data" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="career-application" />
      <p hidden>
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map(({ name, label: text, ...props }) => (
          <label key={name} className="block">
            <span className={label}>{text}</span>
            <input
              name={name}
              required
              className={input}
              {...props}
              {...(name === 'position' && {
                value: position,
                onChange: (e) => onPositionChange(e.target.value),
              })}
            />
          </label>
        ))}
      </div>

      <label className="mt-6 block">
        <span className={label}>Upload Resume (PDF/DOC/DOCX, max 7 MB)</span>
        <input type="file" name="resume" required accept=".pdf,.doc,.docx" className={input} />
      </label>

      <label className="mt-6 flex items-start gap-3 text-xs font-light text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-brand-blue" />
        <span>
          I agree to the use of my submitted information for recruitment and employment-related
          communication.
        </span>
      </label>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-xs text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 inline-flex cursor-pointer items-center gap-3 bg-brand-blue px-7 py-4 text-xs font-medium text-white transition-colors hover:bg-[#165896] disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending...' : 'Submit Your CV'}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </form>
  );
}
