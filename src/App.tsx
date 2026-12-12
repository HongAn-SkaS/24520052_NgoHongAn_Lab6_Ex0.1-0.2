import { useState } from 'react';
import AuthDialog from './components/AuthDialog';
import EvidenceUploadForm from './components/EvidenceUploadForm';
import Feed from './components/Feed';
import { seedPosts } from './data/seedPosts';
import { useAuth } from './hooks/useAuth';
import { useSocialFeed } from './hooks/useSocialFeed';
import { logOut } from './services/auth';

export default function App() {
  const { user, loading } = useAuth();
  const { posts, status } = useSocialFeed(seedPosts);
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <>
      <header className="app-header">
        <h1>Group A: React 19 Foundations</h1>
        {loading ? (
          <p>Checking session…</p>
        ) : user ? (
          <div className="session">
            <span>{user.email}</span>
            <button type="button" onClick={() => void logOut()}>
              Sign out
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setAuthOpen(true)}>
            Sign in
          </button>
        )}
      </header>

      <main>
        <p role="status">Realtime: {status}</p>
        <Feed posts={posts} />
        {user ? <EvidenceUploadForm /> : <p>Sign in to upload evidence.</p>}
      </main>

      <AuthDialog open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}