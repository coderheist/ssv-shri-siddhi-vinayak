import { Router } from 'express';
import { createLead } from '../controllers/leads.controller.js';
import { validateLead } from '../middleware/validators.js';
import { leadRateLimiter } from '../middleware/rateLimiter.js';
import { uploadLeadPhotos } from '../middleware/upload.js';

const router = Router();

router.post('/', leadRateLimiter, uploadLeadPhotos, validateLead, createLead);

export default router;
