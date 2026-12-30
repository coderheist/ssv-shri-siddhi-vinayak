import { Router } from 'express';
import { createContact } from '../controllers/contact.controller.js';
import { validateContact } from '../middleware/validators.js';
import { leadRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/', leadRateLimiter, validateContact, createContact);

export default router;
