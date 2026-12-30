import { useState } from 'react';
import Modal from '../ui/Modal.jsx';
import Stepper from '../ui/Stepper.jsx';
import Button from '../ui/Button.jsx';
import { OptionCards, TextField } from '../ui/FormField.jsx';
import PhotoUploadField from './PhotoUploadField.jsx';
import { useMultiStepForm } from '../../hooks/useMultiStepForm.js';
import { useFindMySolution } from '../../context/FindMySolutionContext.jsx';
import { PROBLEM_TYPES, PROBLEM_LOCATIONS, PROJECT_TYPES, waLink, telLink } from '../../lib/constants.js';
import { isValidIndianPhone, isValidName } from '../../lib/validators.js';
import { submitLeadWithPhotos } from '../../lib/api.js';

const TOTAL_STEPS = 5;

const initialData = {
  problemType: '',
  problemLocation: '',
  projectType: '',
  name: '',
  phone: '',
  email: '',
  address: '',
  photos: [],
};

export default function FindMySolutionModal() {
  const { isOpen, prefill, close } = useFindMySolution();
  const form = useMultiStepForm(TOTAL_STEPS, { ...initialData, ...(prefill || {}) });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  function handleClose() {
    close();
    form.reset();
    setStatus('idle');
    setErrors({});
  }

  function validateStep4() {
    const nextErrors = {};
    if (!isValidName(form.data.name)) nextErrors.name = 'Please enter your full name.';
    if (!isValidIndianPhone(form.data.phone)) nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    setStatus('submitting');
    const label = (list, v) => list.find((o) => o.value === v)?.label || '';
    const message =
      `Site assessment request\n` +
      `Problem: ${label(PROBLEM_TYPES, form.data.problemType)}\n` +
      `Location: ${label(PROBLEM_LOCATIONS, form.data.problemLocation)}\n` +
      `Project type: ${label(PROJECT_TYPES, form.data.projectType)}\n` +
      `Name: ${form.data.name}\n` +
      `Phone: ${form.data.phone}` +
      (form.data.email ? `\nEmail: ${form.data.email}` : '') +
      (form.data.address ? `\nArea: ${form.data.address}` : '') +
      (form.data.photos.length ? `\n(I have ${form.data.photos.length} photo(s) to share)` : '');
    try {
      await submitLeadWithPhotos({
        source: 'find_my_solution',
        problemType: form.data.problemType,
        problemLocation: form.data.problemLocation,
        projectType: form.data.projectType,
        name: form.data.name,
        phone: form.data.phone,
        email: form.data.email,
        address: form.data.address,
        photos: form.data.photos,
      }, message);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  }

  const step = form.stepIndex;

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="p-6 md:p-10">
        {status !== 'success' && <Stepper total={TOTAL_STEPS} current={step} />}

        {status === 'success' ? (
          <div className="text-center py-10">
            <h2 className="text-2xl font-bold text-primary mb-3">Thanks, {form.data.name.split(' ')[0]}!</h2>
            <p className="text-secondary mb-8">
              Our team will review your details and contact you shortly. If it's urgent, reach us directly:
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button href={telLink()} variant="secondary">Call Now</Button>
              <Button href={waLink()} target="_blank" rel="noopener noreferrer" variant="accent">
                WhatsApp Us
              </Button>
            </div>
          </div>
        ) : (
          <>
            {step === 0 && (
              <StepShell title="What's the problem?">
                <OptionCards
                  options={PROBLEM_TYPES}
                  value={form.data.problemType}
                  onChange={(v) => form.updateData({ problemType: v })}
                />
              </StepShell>
            )}

            {step === 1 && (
              <StepShell title="Where is it happening?">
                <OptionCards
                  options={PROBLEM_LOCATIONS}
                  value={form.data.problemLocation}
                  onChange={(v) => form.updateData({ problemLocation: v })}
                />
              </StepShell>
            )}

            {step === 2 && (
              <StepShell title="What type of project is this?">
                <OptionCards
                  options={PROJECT_TYPES}
                  value={form.data.projectType}
                  onChange={(v) => form.updateData({ projectType: v })}
                />
              </StepShell>
            )}

            {step === 3 && (
              <StepShell title="How can we reach you?">
                <div className="space-y-4">
                  <TextField
                    label="Full Name"
                    name="name"
                    value={form.data.name}
                    error={errors.name}
                    onChange={(e) => form.updateData({ name: e.target.value })}
                  />
                  <TextField
                    label="Mobile Number"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    value={form.data.phone}
                    error={errors.phone}
                    onChange={(e) => form.updateData({ phone: e.target.value })}
                  />
                  <TextField
                    label="Email (optional)"
                    name="email"
                    type="email"
                    value={form.data.email}
                    onChange={(e) => form.updateData({ email: e.target.value })}
                  />
                  <TextField
                    label="Address / Area"
                    name="address"
                    value={form.data.address}
                    onChange={(e) => form.updateData({ address: e.target.value })}
                  />
                </div>
              </StepShell>
            )}

            {step === 4 && (
              <StepShell title="Add photos of the problem (optional)">
                <PhotoUploadField
                  files={form.data.photos}
                  onChange={(photos) => form.updateData({ photos })}
                />
              </StepShell>
            )}

            {status === 'error' && (
              <p className="text-sm text-red-600 mt-4">
                Something went wrong submitting your request. Please try again or contact us on WhatsApp.
              </p>
            )}

            <div className="flex items-center justify-between mt-8">
              <Button
                variant="ghost"
                onClick={form.isFirstStep ? handleClose : form.back}
              >
                {form.isFirstStep ? 'Cancel' : 'Back'}
              </Button>

              {form.isLastStep ? (
                <Button
                  variant="accent"
                  onClick={handleSubmit}
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Submitting...' : 'Submit'}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={() => {
                    if (step === 3 && !validateStep4()) return;
                    form.next();
                  }}
                >
                  Next
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}

function StepShell({ title, children }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-primary mb-6">{title}</h2>
      {children}
    </div>
  );
}
