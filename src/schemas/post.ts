import { z } from 'zod';

export const postSchema = z.object({
  _id: z.string().min(1),
  title: z.string().min(1),
  body: z.string(),
  author: z.string(),
  createdAt: z.string(),
});

export type Post = z.infer<typeof postSchema>;