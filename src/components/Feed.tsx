import { useState } from 'react';
import type { Post } from '../schemas/post';
import PostCard from './PostCard';

interface FeedProps {
  posts: Post[];
}

export default function Feed({ posts }: FeedProps) {
  const [highlighted, setHighlighted] = useState<ReadonlySet<string>>(new Set());

  function toggleHighlight(id: string) {
    setHighlighted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  if (posts.length === 0) return <p>No posts yet.</p>;

  return (
    <section aria-label="Feed">
      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          highlighted={highlighted.has(post._id)}
          onToggleHighlight={toggleHighlight}
        />
      ))}
    </section>
  );
}