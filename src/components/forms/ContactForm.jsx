import { useState } from 'react';
import { TextField, TextareaField } from '../ui/FormField.jsx';
import Button from '../ui/Button.jsx';
import { isValidName, isValidIndianPhone, isValidEmail } from '../../lib/validators.js';
import { submitContact } from '../../lib/api.js';

const initial = { name: '', phone: '', email: '', message: '' };

export default function ContactForm() {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  function set(field) {
    return (e) => setData((d) => ({ ...d, [field]: e.target.value }));
  }

  function validate() {
    const next = {};
    if (!isValidName(data.name)) next.name = 'Please enter your full name.';
    if (!isValidIndianPhone(data.phone)) next.phone = 'Please enter a valid 10-digit mobile number.';
    if (!isValidEmail(data.email)) next.email = 'Please enter a valid email address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    const message =
      `Enquiry\n` +
      `Name: ${data.name}\n` +
      `Phone: ${data.phone}` +
      (data.email ? `\nEmail: ${data.email}` : '') +
      (data.message ? `\nMessage: ${data.message}` : '');
    try {
      await submitContact(data, message);
      setStatus('success');
      setData(initial);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <p className="text-secondary">
        Thanks for reaching out &mdash; we&rsquo;ll get back to you shortly.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField label="Full Name" name="name" value={data.name} error={errors.name} onChange={set('name')} />
      <TextField
        label="Mobile Number"
        name="phone"
        type="tel"
        value={data.phone}
        error={errors.phone}
        onChange={set('phone')}
      />
      <TextField
        label="Email (optional)"
        name="email"
        type="email"
        value={data.email}
        error={errors.email}
        onChange={set('email')}
      />
      <TextareaField label="Message" name="message" value={data.message} onChange={set('message')} />
      {status === 'error' && (
        <p className="text-sm text-red-600">Something went wrong. Please try again.</p>
      )}
      <Button type="submit" variant="accent" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
