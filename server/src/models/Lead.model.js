import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    source: {
      type: String,
      enum: ['find_my_solution', 'site_inspection', 'get_quote'],
      required: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: '' },
    address: { type: String, trim: true, default: '' },
    problemType: { type: String, default: '' },
    problemLocation: { type: String, default: '' },
    projectType: { type: String, default: '' },
    preferredDate: { type: String, default: '' },
    details: { type: String, trim: true, maxlength: 1000, default: '' },
    photos: { type: [String], default: [] },
    status: {
      type: String,
      enum: ['new', 'contacted', 'converted', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export const Lead = mongoose.model('Lead', leadSchema);
