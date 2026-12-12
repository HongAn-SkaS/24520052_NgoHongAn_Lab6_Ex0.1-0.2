import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ALLOWED_MIME_TYPES, evidenceSchema } from '../schemas/upload';

export default function EvidenceUploadForm() {
  const titleId = useId();
  const fileId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFile(event.target.files?.[0] ?? null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);

    const parsed = evidenceSchema.safeParse({ title, file });
    if (!parsed.success) {
      setErrors(parsed.error.issues.map((issue) => issue.message));
      return;
    }
    setErrors([]);

    const formData = new FormData();
    formData.append('title', parsed.data.title);
    formData.append('file', parsed.data.file);

    const apiUrl = import.meta.env.VITE_API_URL;
    if (!apiUrl) {
      setMessage('VITE_API_URL is not set: payload was built but not sent.');
      return;
    }

    setSubmitting(true);
    try {
      // No manual Content-Type header: the browser sets multipart/form-data with the boundary.
      const response = await fetch(`${apiUrl}/api/evidence`, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error(`Server responded with ${response.status}`);
      setMessage('Upload succeeded.');
      setTitle('');
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      setErrors([err instanceof Error ? err.message : 'Upload failed']);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Upload evidence">
      <h2>Upload evidence</h2>

      <div className="field">
        <label htmlFor={titleId}>Title</label>
        <input
          id={titleId}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor={fileId}>Image (JPEG, PNG or WebP, max 5MB)</label>
        <input
          id={fileId}
          ref={fileInputRef}
          type="file"
          accept={ALLOWED_MIME_TYPES.join(',')}
          onChange={handleFileChange}
        />
      </div>

      {errors.length > 0 && (
        <ul role="alert" className="error">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
      {message && <p role="status">{message}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Uploading…' : 'Upload'}
      </button>
    </form>
  );
}