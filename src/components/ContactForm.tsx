import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { profile } from '../config';

// Delivery uses FormSubmit (formsubmit.co). No key needed; the inbox owner activates it once.
const endpoint = 'https://formsubmit.co/ajax/' + profile.email;

export default function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          _subject: 'Portfolio: ' + data.subject,
          _replyto: data.email,
          _template: 'table',
          submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        }),
      });
      const out = await res.json();
      if (!res.ok || String(out.success) !== 'true') throw new Error(out.message);
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  };

  return (
    <form onSubmit={submit} className="glass space-y-4 rounded-2xl p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">
          Full Name
          <input className="field mt-2" name="name" required autoComplete="name" />
        </label>
        <label className="block text-sm font-medium text-ink">
          Email Address
          <input className="field mt-2" name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label className="block text-sm font-medium text-ink">
        Subject
        <input className="field mt-2" name="subject" required />
      </label>
      <label className="block text-sm font-medium text-ink">
        Message
        <textarea className="field mt-2 resize-y" name="message" rows={5} required />
      </label>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="btn-primary disabled:pointer-events-none disabled:opacity-60"
          disabled={state === 'sending'}
        >
          {state === 'sending' ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
          {state === 'sending' ? 'Sending' : 'Send Message'}
        </button>
        <p role="status" className="text-sm">
          {state === 'sent' && (
            <span className="inline-flex items-center gap-2 text-violet-soft">
              <CheckCircle2 size={17} aria-hidden="true" />Message sent. Thank you.
            </span>
          )}
          {state === 'error' && (
            <span className="inline-flex items-center gap-2 text-violet-soft">
              <AlertCircle size={17} aria-hidden="true" />Message not sent. Please email {profile.email} directly.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
