import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Email and password are required');
      return;
    }
    setError('');
    setOk(true);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
        <h1 className="text-2xl font-bold text-navy text-center">Login</h1>
        <p className="text-center text-sm text-slate-500 mt-1">Demo UI only — no real authentication</p>

        {ok ? (
          <p className="mt-6 text-center text-safe font-medium">
            Logged in (demo). Explore the{' '}
            <Link to="/dashboard" className="underline">
              dashboard
            </Link>
            .
          </p>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 rounded-xl border px-4 py-2.5"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 rounded-xl border px-4 py-2.5"
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                Remember me
              </label>
              <span className="text-ocean cursor-default">Forgot password?</span>
            </div>
            {error && <p className="text-alert text-xs">{error}</p>}
            <button type="submit" className="w-full py-2.5 rounded-xl bg-ocean text-white font-semibold">
              Login
            </button>
          </form>
        )}

        <p className="text-center text-sm text-slate-500 mt-6">
          No account?{' '}
          <Link to="/signup" className="text-ocean font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
