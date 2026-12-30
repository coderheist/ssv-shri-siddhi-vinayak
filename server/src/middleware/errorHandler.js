export function notFoundHandler(req, res) {
  res.status(404).json({ message: 'Not found' });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  // Multer errors (bad file type from fileFilter, oversize, too many files) are
  // client mistakes, not server failures.
  if (err.name === 'MulterError' || /photos are allowed/.test(err.message || '')) {
    return res.status(400).json({ message: err.message || 'Invalid file upload.' });
  }
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
}
