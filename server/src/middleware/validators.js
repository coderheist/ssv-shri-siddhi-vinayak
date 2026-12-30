function isValidIndianPhone(value) {
  if (typeof value !== 'string') return false;
  const digits = value.replace(/[^0-9]/g, '').replace(/^91/, '');
  return /^[6-9]\d{9}$/.test(digits);
}

function isValidEmail(value) {
  if (!value) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateLead(req, res, next) {
  const { source, name, phone, email } = req.body;
  const errors = {};

  if (!['find_my_solution', 'site_inspection', 'get_quote'].includes(source)) {
    errors.source = 'Invalid lead source.';
  }
  if (!name || name.trim().length < 2 || name.trim().length > 100) {
    errors.name = 'Please provide a valid name.';
  }
  if (!isValidIndianPhone(phone)) {
    errors.phone = 'Please provide a valid 10-digit Indian mobile number.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }
  next();
}

export function validateContact(req, res, next) {
  const { name, phone, email } = req.body;
  const errors = {};

  if (!name || name.trim().length < 2 || name.trim().length > 100) {
    errors.name = 'Please provide a valid name.';
  }
  if (!isValidIndianPhone(phone)) {
    errors.phone = 'Please provide a valid 10-digit Indian mobile number.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }
  next();
}
