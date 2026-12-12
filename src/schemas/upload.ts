import { z } from 'zod';

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
export const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

export const evidenceSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  file: z
    .instanceof(File, { message: 'Choose an image file' })
    .refine((f) => f.size <= MAX_UPLOAD_BYTES, 'File must be 5MB or smaller')
    .refine(
      (f) => (ALLOWED_MIME_TYPES as readonly string[]).includes(f.type),
      'Only JPEG, PNG or WebP images are allowed',
    ),
});

export type EvidenceInput = z.infer<typeof evidenceSchema>;