import { useState } from 'react';

export default function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setBusy(true);
    setStatus('Sending…');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!response.ok || !(await response.json()).saved) throw Error();
      form.reset();
      setStatus('Message saved.');
    } catch {
      setStatus('We couldn’t confirm receipt. Your message is still here.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form method="post" action="https://forms.example/f/FORM_ID" onSubmit={submit}>
      <p><label>Name <input name="name" autoComplete="name" readOnly={busy} /></label></p>
      <p><label>Email <input name="email" type="email" autoComplete="email" required readOnly={busy} /></label></p>
      <p><label>Message <textarea name="message" required readOnly={busy} /></label></p>
      <button type="submit" disabled={busy}>Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
