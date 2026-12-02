import { useState } from 'react';
import StatCard from '../components/StatCard';

export default function Community() {
  const [form, setForm] = useState({ name: '', email: '', area: '', role: 'Volunteer' });
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setDone(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-navy">Community</h1>
      <p className="text-slate-500 mt-2 text-sm">
        Participate, volunteer, and strengthen local flood awareness. Demo registration only.
      </p>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Demo reports" value="6+" color="navy" />
        <StatCard label="Sample confirmations" value="99" color="ocean" />
        <StatCard label="Focus areas" value="5" color="safe" />
        <StatCard label="Volunteers (demo)" value="—" color="warn" />
      </div>

      <section className="mt-10 grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border shadow-md p-6">
          <h2 className="font-bold text-xl text-navy mb-3">Why participate?</h2>
          <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
            <li>Share timely street-level observations</li>
            <li>Help neighbours avoid flooded routes</li>
            <li>Support awareness drives in your ward</li>
            <li>Practice coordinated community response</li>
          </ul>
          <h3 className="font-semibold text-navy mt-6 mb-2">Recent contributions (sample)</h3>
          <ul className="text-sm text-slate-500 space-y-1">
            <li>• Bellandur ORR report confirmed by 24 users</li>
            <li>• Silk Board junction photos shared</li>
            <li>• Hebbal waterlogging update verified</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border shadow-md p-6">
          <h2 className="font-bold text-xl text-navy mb-3">Volunteer registration</h2>
          {done ? (
            <p className="text-safe font-medium">
              Thanks! This is a frontend demo — your interest was recorded only in this session.
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <input
                className="w-full rounded-xl border px-4 py-2.5"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                type="email"
                className="w-full rounded-xl border px-4 py-2.5"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <input
                className="w-full rounded-xl border px-4 py-2.5"
                placeholder="Area / ward"
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
              />
              <select
                className="w-full rounded-xl border px-4 py-2.5"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option>Volunteer</option>
                <option>Reporter</option>
                <option>Awareness coordinator</option>
              </select>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-ocean text-white font-semibold">
                Register interest
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="mt-10 bg-gradient-to-r from-ocean to-cyan rounded-2xl p-6 text-white">
        <h2 className="font-bold text-xl mb-2">Awareness initiatives</h2>
        <p className="text-sm text-white/90">
          Workshops on drain hygiene, school safety drills, and map literacy can reduce monsoon risk.
          FloodWatch’s demo UI is designed to support such outreach stories in academic presentations.
        </p>
      </section>
    </div>
  );
}
