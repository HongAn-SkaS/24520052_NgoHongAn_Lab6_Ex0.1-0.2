import type { Post } from '../schemas/post';

export const seedPosts: Post[] = [
  {
    _id: 'seed-1',
    title: 'Welcome to the feed',
    body: 'This is the initial snapshot loaded before any real-time events arrive.',
    author: 'system',
    createdAt: '2026-12-01T08:00:00.000Z',
  },
  {
    _id: 'seed-2',
    title: 'Stable keys matter',
    body: 'Each card uses its database id as the React key, never the array index.',
    author: 'system',
    createdAt: '2026-12-02T09:30:00.000Z',
  },
];