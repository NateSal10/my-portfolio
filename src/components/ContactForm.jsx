import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { validateContact } from '../lib/validateContact';

const EMPTY_FORM = { name: '', email: '', message: '' };
const REQUEST_TIMEOUT_MS = 15000;
const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Message', multiline: true, autoComplete: 'off' },
];

function Field({ field, value, error, onChange }) {
  const id = `contact-${field.name}`;
  const Control = field.multiline ? 'textarea' : 'input';
  return (
    <div className={field.multiline ? 'sm:col-span-2' : undefined}>
      <label htmlFor={id} className="font-medium">{field.label}</label>
      <Control
        id={id}
        name={field.name}
        className="field"
        type={field.type}
        rows={field.multiline ? 5 : undefined}
        autoComplete={field.autoComplete}
        required
        value={value}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(field.name, event.target.value)}
      />
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}

async function sendMessage(values) {
  const response = await fetch(PROFILE.contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
}

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const sentMessage = useRef(null);

  useEffect(() => {
    if (status === 'sent') sentMessage.current?.focus();
  }, [status]);

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    const found = validateContact(form);
    setErrors(found);
    const firstInvalid = FIELDS.find((field) => found[field.name]);
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid.name)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await sendMessage(form);
      setStatus('sent');
    } catch (error) {
      console.error('Contact form:', error);
      setStatus('failed');
    }
  };

  // Spoken by screen readers: the sending state, or what still needs fixing.
  const announcement = status === 'sending'
    ? 'Sending your message.'
    : Object.values(errors).filter(Boolean).join(' ');

  if (status === 'sent') {
    return (
      <p ref={sentMessage} tabIndex={-1} role="status" className="rounded border border-line bg-wash p-5">
        Message sent. Thanks for reaching out — I’ll get back to you soon.
      </p>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      {FIELDS.map((field) => (
        <Field key={field.name} field={field} value={form[field.name]} error={errors[field.name]} onChange={updateField} />
      ))}
      <div className="sm:col-span-2">
        <p role="status" className="sr-only">{announcement}</p>
        {status === 'failed' && (
          <p role="alert" className="mb-3 text-danger">
            Your message didn’t send. Try again, or email me at {PROFILE.email}.
          </p>
        )}
        {/* aria-disabled keeps focus on the button; the handler ignores repeat submits. */}
        <button type="submit" className="button button-primary aria-disabled:cursor-wait" aria-disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
