import { useRef, useState } from 'react';
import { ACCEPTED_PHOTO_TYPES, MAX_PHOTOS, MAX_PHOTO_SIZE_MB } from '../../lib/constants.js';
import { validatePhotoFile } from '../../lib/validators.js';

export default function PhotoUploadField({ files, onChange }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');

  function handleFiles(fileList) {
    const incoming = Array.from(fileList);
    const combined = [...files];
    for (const file of incoming) {
      if (combined.length >= MAX_PHOTOS) {
        setError(`You can upload up to ${MAX_PHOTOS} photos.`);
        break;
      }
      const fileError = validatePhotoFile(file, ACCEPTED_PHOTO_TYPES, MAX_PHOTO_SIZE_MB);
      if (fileError) {
        setError(fileError);
        continue;
      }
      combined.push(file);
    }
    setError('');
    onChange(combined.slice(0, MAX_PHOTOS));
  }

  function removeAt(index) {
    onChange(files.filter((_, i) => i !== index));
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full min-h-[96px] border-2 border-dashed border-border rounded-sm flex flex-col items-center justify-center gap-1 text-secondary hover:border-accent transition-colors"
      >
        <span className="text-sm font-medium">Tap to add photos (optional)</span>
        <span className="text-xs">JPG, PNG or WebP · up to {MAX_PHOTOS} · max {MAX_PHOTO_SIZE_MB}MB each</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_PHOTO_TYPES.join(',')}
        multiple
        className="hidden"
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
      />
      {error && <p className="text-xs text-red-600 mt-2">{error}</p>}
      {files.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mt-4">
          {files.map((file, i) => (
            <div key={i} className="relative aspect-square rounded-sm overflow-hidden border border-border">
              <img
                src={URL.createObjectURL(file)}
                alt={`Upload preview ${i + 1}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeAt(i)}
                aria-label="Remove photo"
                className="absolute top-1 right-1 min-w-[28px] min-h-[28px] bg-primary/80 text-bg rounded-full text-sm flex items-center justify-center"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
