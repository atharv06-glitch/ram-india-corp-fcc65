import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { site } from '../../data/site';

const input = 'mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-sm text-ink focus:border-brand-blue focus:outline-none';
const fieldName = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/_$/, '');

/** One registration form, received by Netlify Forms. The first field is required, as are phone numbers. */
export default function RegisterForm({ form, fields }) {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new URLSearchParams(new FormData(e.currentTarget));
    setStatus('submitting');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p role="status" className="border border-emerald-200 bg-emerald-50/70 p-6 text-sm text-ink">
        Thank you. Your details have been submitted and our team will get in touch.
      </p>
    );
  }

  return (
    <form name={form} method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value={form} />
      <p hidden>
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map(([label, type = 'text'], i) => (
          <label key={label} className={`block ${type === 'textarea' ? 'sm:col-span-2' : ''}`}>
            <span className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">{label}</span>
            {type === 'textarea' ? (
              <textarea name={fieldName(label)} rows={3} className={input} />
            ) : (
              <input name={fieldName(label)} type={type} required={i === 0 || type === 'tel'} className={input} />
            )}
          </label>
        ))}
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-xs text-red-600">
          We could not send your details. Please email {site.email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 inline-flex cursor-pointer items-center gap-3 bg-brand-blue px-7 py-4 text-xs font-medium text-white transition-colors hover:bg-[#165896] disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending...' : 'Submit'}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </form>
  );
}
