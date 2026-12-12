import type { Post } from '../schemas/post';

interface PostCardProps {
  post: Post;
  highlighted: boolean;
  onToggleHighlight: (id: string) => void;
}

export default function PostCard({ post, highlighted, onToggleHighlight }: PostCardProps) {
  return (
    <article className={highlighted ? 'post post--highlighted' : 'post'}>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <footer>
        <small>
          {post.author} ·{' '}
          <time dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleString()}</time>
        </small>
        <button
          type="button"
          aria-pressed={highlighted}
          onClick={() => onToggleHighlight(post._id)}
        >
          {highlighted ? 'Unhighlight' : 'Highlight'}
        </button>
      </footer>
    </article>
  );
}