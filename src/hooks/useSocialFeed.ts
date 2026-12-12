import { useEffect, useState } from 'react';
import Pusher from 'pusher-js';
import { postSchema, type Post } from '../schemas/post';

type FeedStatus = 'disabled' | 'connecting' | 'connected' | 'error';

const PUSHER_KEY = import.meta.env.VITE_PUSHER_KEY;
const PUSHER_CLUSTER = import.meta.env.VITE_PUSHER_CLUSTER;
const REALTIME_ENABLED = Boolean(PUSHER_KEY && PUSHER_CLUSTER);

const CHANNEL_NAME = 'feed';
const EVENT_NAME = 'post:created';

function mergeById(current: Post[], incoming: Post): Post[] {
  const index = current.findIndex((post) => post._id === incoming._id);
  if (index === -1) return [incoming, ...current];
  const next = current.slice();
  next[index] = incoming;
  return next;
}

export function useSocialFeed(initialPosts: Post[]) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [status, setStatus] = useState<FeedStatus>(
    REALTIME_ENABLED ? 'connecting' : 'disabled',
  );

  useEffect(() => {
    if (!PUSHER_KEY || !PUSHER_CLUSTER) return;

    const pusher = new Pusher(PUSHER_KEY, { cluster: PUSHER_CLUSTER });
    const channel = pusher.subscribe(CHANNEL_NAME);

    pusher.connection.bind('connected', () => setStatus('connected'));
    pusher.connection.bind('error', () => setStatus('error'));

    channel.bind(EVENT_NAME, (payload: unknown) => {
      const parsed = postSchema.safeParse(payload);
      if (parsed.success) {
        setPosts((current) => mergeById(current, parsed.data));
      }
    });

    return () => {
      channel.unbind_all();
      pusher.connection.unbind_all();
      pusher.unsubscribe(CHANNEL_NAME);
      pusher.disconnect();
    };
  }, []);

  return { posts, status };
}