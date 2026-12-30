export function isValidName(value) {
  return typeof value === 'string' && value.trim().length >= 2 && value.trim().length <= 100;
}

export function isValidIndianPhone(value) {
  if (typeof value !== 'string') return false;
  const digits = value.replace(/[^0-9]/g, '').replace(/^91/, '');
  return /^[6-9]\d{9}$/.test(digits);
}

export function isValidEmail(value) {
  if (!value) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validatePhotoFile(file, acceptedTypes, maxSizeMb) {
  if (!acceptedTypes.includes(file.type)) {
    return `${file.name}: unsupported file type. Use JPG, PNG, or WebP.`;
  }
  if (file.size > maxSizeMb * 1024 * 1024) {
    return `${file.name}: file exceeds ${maxSizeMb}MB limit.`;
  }
  return null;
}
