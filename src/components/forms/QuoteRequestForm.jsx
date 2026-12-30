import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TextField, SelectField, TextareaField } from '../ui/FormField.jsx';
import Button from '../ui/Button.jsx';
import { isValidName, isValidIndianPhone } from '../../lib/validators.js';
import { submitLead } from '../../lib/api.js';
import { PROJECT_TYPES } from '../../lib/constants.js';

const initial = { name: '', phone: '', projectType: '', details: '' };

export default function QuoteRequestForm() {
  const [params] = useSearchParams();
  const product = params.get('product')?.slice(0, 100);
  const [data, setData] = useState({ ...initial, details: product ? `I need a quote for ${product}.` : '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  function set(field) {
    return (e) => setData((d) => ({ ...d, [field]: e.target.value }));
  }

  function validate() {
    const next = {};
    if (!isValidName(data.name)) next.name = 'Please enter your full name.';
    if (!isValidIndianPhone(data.phone)) next.phone = 'Please enter a valid 10-digit mobile number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    const type = PROJECT_TYPES.find((p) => p.value === data.projectType)?.label || '';
    const message =
      `Quote request\n` +
      `Name: ${data.name}\n` +
      `Phone: ${data.phone}` +
      (type ? `\nProject type: ${type}` : '') +
      (data.details ? `\nDetails: ${data.details}` : '');
    try {
      await submitLead({ source: 'get_quote', ...data }, message);
      setStatus('success');
      setData(initial);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <p className="text-secondary">
        Thanks &mdash; we&rsquo;ve received your request and will send a quote shortly.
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
      <SelectField
        label="Project Type"
        name="projectType"
        options={PROJECT_TYPES}
        value={data.projectType}
        onChange={set('projectType')}
      />
      <TextareaField
        label="What do you need a quote for?"
        name="details"
        value={data.details}
        onChange={set('details')}
      />
      {status === 'error' && (
        <p className="text-sm text-red-600">Something went wrong. Please try again.</p>
      )}
      <Button type="submit" variant="accent" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting...' : 'Request Quote'}
      </Button>
    </form>
  );
}
