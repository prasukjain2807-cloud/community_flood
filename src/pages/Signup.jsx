import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('All fields are required');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setError('');
    setOk(true);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
        <h1 className="text-2xl font-bold text-navy text-center">Create account</h1>
        <p className="text-center text-sm text-slate-500 mt-1">Demo registration — no server</p>

        {ok ? (
          <p className="mt-6 text-center text-safe font-medium">
            Account created (demo).{' '}
            <Link to="/login" className="underline">
              Login
            </Link>
          </p>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium">Full name</label>
              <input name="name" value={form.name} onChange={update} className="w-full mt-1 rounded-xl border px-4 py-2.5" />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input type="email" name="email" value={form.email} onChange={update} className="w-full mt-1 rounded-xl border px-4 py-2.5" />
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <input type="password" name="password" value={form.password} onChange={update} className="w-full mt-1 rounded-xl border px-4 py-2.5" />
            </div>
            <div>
              <label className="text-sm font-medium">Confirm password</label>
              <input type="password" name="confirm" value={form.confirm} onChange={update} className="w-full mt-1 rounded-xl border px-4 py-2.5" />
            </div>
            {error && <p className="text-alert text-xs">{error}</p>}
            <button type="submit" className="w-full py-2.5 rounded-xl bg-cyan text-navy font-semibold">
              Create account
            </button>
          </form>
        )}

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-ocean font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
