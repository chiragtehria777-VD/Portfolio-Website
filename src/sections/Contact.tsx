import { useState, type FormEvent } from 'react';
import { site } from '../data/site';
import { copyText } from '../lib/hooks';

const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
type Fields = { name: string; email: string; message: string };

export default function Contact() {
  const [v, set] = useState<Fields>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState('');
  const [sending, setSending] = useState(false);
  const mailto = () => `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio message from ${v.name.trim()}`)}&body=${encodeURIComponent(`${v.message.trim()}\n\nFrom: ${v.name.trim()} <${v.email.trim()}>`)}`;

  async function submit(e: FormEvent) {
    e.preventDefault();
    const err: Partial<Fields> = {};
    if (v.name.trim().length < 2) err.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) err.email = 'Enter an email address like name@example.com.';
    if (v.message.trim().length < 10) err.message = 'Write at least 10 characters.';
    setErrors(err); setStatus(null);
    const first = Object.keys(err)[0];
    if (first) { document.getElementById(`f-${first}`)?.focus(); return; }
    if (!endpoint) {
      window.location.href = mailto();
      setStatus({ ok: true, text: `Opening your email app with the message drafted. Press send there. If nothing opened, write to ${site.email}.` });
      return;
    }
    setSending(true);
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) });
      if (!r.ok) throw new Error(String(r.status));
      setStatus({ ok: true, text: 'Message sent.' }); set({ name: '', email: '', message: '' });
    } catch {
      setStatus({ ok: false, text: `The message could not be sent. Please email ${site.email} instead.` });
    } finally { setSending(false); }
  }

  const field = (k: keyof Fields, label: string, type = 'text') => (
    <label>
      <span>{label}</span>
      {k === 'message'
        ? <textarea id={`f-${k}`} rows={5} value={v[k]} aria-invalid={!!errors[k]} onChange={(e) => set({ ...v, [k]: e.target.value })} />
        : <input id={`f-${k}`} type={type} autoComplete={k} value={v[k]} aria-invalid={!!errors[k]} onChange={(e) => set({ ...v, [k]: e.target.value })} />}
      {errors[k] && <em role="alert">{errors[k]}</em>}
    </label>
  );

  return (
    <section id="contact" className="wrap contact">
      <div data-reveal>
        <h2>Have an idea? Let's build something.</h2>
        <p className="lead">Always interested in exploring new technologies, discussing ideas and collaborating on meaningful projects.</p>
        <a className="email" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="row">
          <button className="btn" onClick={async () => { setCopied((await copyText(site.email)) ? 'Email copied' : 'Copy failed. Select the address above.'); setTimeout(() => setCopied(''), 3000); }}>Copy email</button>
          <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p role="status" className="ok">{copied}</p>
      </div>
      <form className="glass" onSubmit={submit} noValidate data-reveal>
        {field('name', 'Your name')}
        {field('email', 'Your email', 'email')}
        {field('message', 'Message')}
        <button className="btn solid" disabled={sending}>{sending ? 'Sending…' : endpoint ? 'Send message' : 'Open in email app'}</button>
        <p role="status" className={status?.ok === false ? 'bad' : 'ok'}>{status?.text}</p>
      </form>
    </section>
  );
}
