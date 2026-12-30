import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';

// Mirrors src/lib/constants.js (MAX_PHOTOS, MAX_PHOTO_SIZE_MB, ACCEPTED_PHOTO_TYPES)
// on the frontend — kept in sync manually since the two apps don't share a module.
const MAX_PHOTOS = 6;
const MAX_PHOTO_SIZE_MB = 5;
const ACCEPTED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const uploadDir = path.join(process.cwd(), 'uploads', 'leads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

function fileFilter(req, file, cb) {
  if (!ACCEPTED_PHOTO_TYPES.includes(file.mimetype)) {
    return cb(new Error('Only JPG, PNG or WebP photos are allowed.'));
  }
  cb(null, true);
}

export const uploadLeadPhotos = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_PHOTO_SIZE_MB * 1024 * 1024, files: MAX_PHOTOS },
}).array('photos', MAX_PHOTOS);
