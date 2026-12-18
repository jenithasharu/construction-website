import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { getValidToken, saveToken } from '../auth.js';

// Let an admin sign in and save the one-hour token from the backend.
export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (getValidToken()) return <Navigate to="/enquiries" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
      const response = await fetch(`${apiUrl}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Unable to sign in. Please try again.');
      saveToken(result.token);
      navigate('/enquiries', { replace: true });
    } catch (requestError) {
      setError(requestError.message || 'Could not connect to the backend.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5 py-12">
      <section className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-green font-display text-xl font-extrabold text-white">N</div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-green">Northline Construction</p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">Welcome back</h1>
          <p className="mt-2 text-sm text-muted">Sign in to view project enquiries.</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-white p-7 shadow-[0_18px_60px_rgba(32,41,35,0.06)] sm:p-9">
          <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="username">Username</label>
          <input id="username" autoComplete="username" required value={username} onChange={(event) => setUsername(event.target.value)} className="mb-5 w-full rounded-xl border border-line bg-paper/50 px-4 py-3 outline-none transition placeholder:text-muted/70 focus:border-green focus:ring-2 focus:ring-green/10" placeholder="Enter your username" />

          <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="password">Password</label>
          <div className="relative">
            <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-line bg-paper/50 px-4 py-3 pr-12 outline-none transition placeholder:text-muted/70 focus:border-green focus:ring-2 focus:ring-green/10" placeholder="Enter your password" />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted transition hover:text-green"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                {showPassword ? (
                  <>
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                    <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.3 4.5 9 7-.3 1.1-1.2 2.6-2.6 3.9M6.2 6.2C4.4 7.4 3.3 9.3 3 12c.7 2.5 4 7 9 7 1 0 2-.2 2.9-.5" />
                  </>
                ) : (
                  <>
                    <path d="M2.5 12s3.3-7 9.5-7 9.5 7 9.5 7-3.3 7-9.5 7-9.5-7-9.5-7z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </>
                )}
              </svg>
            </button>
          </div>

          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="mt-7 w-full rounded-full bg-green px-5 py-3.5 font-semibold text-white transition hover:bg-green-dark disabled:cursor-wait disabled:opacity-65">
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-muted">Your session is protected and expires after one hour.</p>
      </section>
    </main>
  );
}
