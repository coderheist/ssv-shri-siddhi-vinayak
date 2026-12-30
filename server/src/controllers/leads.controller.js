import { Lead } from '../models/Lead.model.js';

export async function createLead(req, res, next) {
  try {
    const photos = (req.files || []).map((file) => file.filename);
    const lead = await Lead.create({ ...req.body, photos });
    res.status(201).json({ id: lead._id });
  } catch (err) {
    next(err);
  }
}
