// Canonical site origin. Set VITE_SITE_URL at build time once the real domain is live.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://ssv-constuction.com').replace(/\/$/, '');

// City-centre coordinates for Mathura (approximate; replace with the shop's exact pin when known).
export const GEO = { lat: 27.4924, lng: 77.6737, region: 'IN-UP', placename: 'Mathura' };

export const BUSINESS = {
  name: 'Shri Siddhi Vinayak',
  legalName: 'Shri Siddhi Vinayak Construction Solution',
  phone: '+919219792647',
  phoneDisplay: '+91 92197 92647',
  whatsapp: '919219792647',
  email: 'vishaljain@ssv-constuction.com',
  address: 'Mathura, Uttar Pradesh',
  serviceAreas: ['Mathura', 'Vrindavan', 'Govardhan'],
  serviceAreasText: 'Mathura, Vrindavan, and Govardhan',
  yearsExperience: 10,
};

export function waLink(message) {
  const text = encodeURIComponent(message || `Hi, I'd like to know more about your services.`);
  return `https://wa.me/${BUSINESS.whatsapp}?text=${text}`;
}

export function telLink() {
  return `tel:${BUSINESS.phone}`;
}

export const PROBLEM_TYPES = [
  { value: 'water_leakage', label: 'Water Leakage' },
  { value: 'dampness', label: 'Dampness' },
  { value: 'retaining_wall_leakage', label: 'Retaining Wall Leakage' },
  { value: 'basement_leakage', label: 'Basement Leakage' },
  { value: 'bathroom_leakage', label: 'Bathroom Leakage' },
  { value: 'concrete_cracks', label: 'Concrete Cracks' },
  { value: 'concrete_damage', label: 'Concrete Damage' },
  { value: 'tank_leakage', label: 'Swimming Pool / Tank Leakage' },
  { value: 'waterproofing', label: 'Waterproofing' },
  { value: 'other', label: 'Other' },
];

export const PROBLEM_LOCATIONS = [
  { value: 'retaining_wall', label: 'Retaining Wall' },
  { value: 'basement', label: 'Basement' },
  { value: 'bathroom', label: 'Bathroom' },
  { value: 'floor', label: 'Floor' },
  { value: 'wall', label: 'Wall' },
  { value: 'rcc_structure', label: 'RCC Structure' },
  { value: 'other', label: 'Other' },
];

export const PROJECT_TYPES = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'industrial', label: 'Industrial' },
  { value: 'hotel', label: 'Hotel' },
  { value: 'other', label: 'Other' },
];

export const MAX_PHOTOS = 6;
export const MAX_PHOTO_SIZE_MB = 5;
export const ACCEPTED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
