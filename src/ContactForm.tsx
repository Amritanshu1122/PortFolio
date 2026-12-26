import { FormEvent, useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { profile } from './config';

// Delivery uses FormSubmit (formsubmit.co). No key needed; the inbox owner activates it once.
const endpoint = 'https://formsubmit.co/ajax/' + profile.email;
const field = 'w-full rounded-lg border border-line bg-bg px-3 py-2';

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
        body: JSON.stringify({ ...data, _subject: 'Portfolio: ' + data.subject, _replyto: data.email, _template: 'table',
          submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST' }),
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
    <form onSubmit={submit} className="card space-y-3">
      <label className="block text-sm">Full Name<input className={field} name="name" required autoComplete="name" /></label>
      <label className="block text-sm">Email Address<input className={field} name="email" type="email" required autoComplete="email" /></label>
      <label className="block text-sm">Subject<input className={field} name="subject" required /></label>
      <label className="block text-sm">Message<textarea className={field} name="message" rows={5} required /></label>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button className="btn bg-teal font-semibold text-bg disabled:opacity-60" disabled={state === 'sending'}>
        {state === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {state === 'sending' ? 'Sending' : 'Send Message'}
      </button>
      <p role="status" className="text-sm">
        {state === 'sent' && <span className="pop flex items-center gap-2 text-teal"><CheckCircle2 size={18} />Message sent. Thank you.</span>}
        {state === 'error' && <span className="text-amber-400">Message not sent. Please email {profile.email} directly.</span>}
      </p>
    </form>
  );
}
