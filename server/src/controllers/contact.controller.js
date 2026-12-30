import { Contact } from '../models/Contact.model.js';

export async function createContact(req, res, next) {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json({ id: contact._id });
  } catch (err) {
    next(err);
  }
}
