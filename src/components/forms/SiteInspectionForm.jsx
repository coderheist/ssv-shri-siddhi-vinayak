import { useState } from 'react';
import { TextField, SelectField } from '../ui/FormField.jsx';
import Button from '../ui/Button.jsx';
import { isValidName, isValidIndianPhone } from '../../lib/validators.js';
import { submitLead } from '../../lib/api.js';
import { PROBLEM_TYPES } from '../../lib/constants.js';

const initial = { name: '', phone: '', address: '', problemType: '', preferredDate: '' };

export default function SiteInspectionForm() {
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
    if (!data.address.trim()) next.address = 'Please enter the site address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    const issue = PROBLEM_TYPES.find((p) => p.value === data.problemType)?.label || '';
    const message =
      `Site visit request\n` +
      `Name: ${data.name}\n` +
      `Phone: ${data.phone}\n` +
      `Site address: ${data.address}` +
      (issue ? `\nIssue: ${issue}` : '') +
      (data.preferredDate ? `\nPreferred date: ${data.preferredDate}` : '');
    try {
      await submitLead({ source: 'site_inspection', ...data }, message);
      setStatus('success');
      setData(initial);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <p className="text-secondary">
        Your site visit request has been received. We&rsquo;ll call you shortly to confirm a time.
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
        label="Site Address"
        name="address"
        value={data.address}
        error={errors.address}
        onChange={set('address')}
      />
      <SelectField
        label="What's the issue? (optional)"
        name="problemType"
        options={PROBLEM_TYPES}
        value={data.problemType}
        onChange={set('problemType')}
      />
      <TextField
        label="Preferred Date (optional)"
        name="preferredDate"
        type="date"
        value={data.preferredDate}
        onChange={set('preferredDate')}
      />
      {status === 'error' && (
        <p className="text-sm text-red-600">Something went wrong. Please try again.</p>
      )}
      <Button type="submit" variant="accent" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting...' : 'Book Site Visit'}
      </Button>
    </form>
  );
}
