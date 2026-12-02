import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Required';
    if (!form.email.trim()) err.email = 'Required';
    if (!form.subject.trim()) err.subject = 'Required';
    if (!form.message.trim()) err.message = 'Required';
    setErrors(err);
    if (Object.keys(err).length) return;
    setSent(true);
  };

  const field = 'w-full rounded-xl border border-slate-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-ocean/40';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-navy">Contact Us</h1>
      <p className="text-slate-500 text-sm mt-1">Demo contact form — messages are not sent to a server.</p>

      <div className="mt-8 grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border shadow-md p-6">
          {sent ? (
            <p className="text-safe font-medium">Thank you! (Frontend demo only — nothing was emailed.)</p>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <input name="name" value={form.name} onChange={update} className={field} />
                {errors.name && <p className="text-alert text-xs">{errors.name}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input type="email" name="email" value={form.email} onChange={update} className={field} />
                {errors.email && <p className="text-alert text-xs">{errors.email}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Subject</label>
                <input name="subject" value={form.subject} onChange={update} className={field} />
                {errors.subject && <p className="text-alert text-xs">{errors.subject}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea name="message" rows={4} value={form.message} onChange={update} className={field} />
                {errors.message && <p className="text-alert text-xs">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-ocean text-white font-semibold">
                Submit
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border shadow-md p-6">
            <h2 className="font-bold text-navy mb-3">Project team</h2>
            <p className="text-sm text-slate-600">
              FloodWatch is presented as a college engineering project. Team details can be customised
              for your submission.
            </p>
            <ul className="mt-3 text-sm text-slate-500 space-y-1">
              <li>• Frontend: React + Vite + Tailwind</li>
              <li>• Map: Leaflet / OpenStreetMap</li>
              <li>• Data: sample JS + localStorage demo</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl border shadow-md p-6">
            <h2 className="font-bold text-navy mb-3">FAQ</h2>
            <div className="space-y-3 text-sm text-slate-600">
              <div>
                <p className="font-medium text-navy">Is this live flood data?</p>
                <p>No. All reports and alerts are demonstration samples.</p>
              </div>
              <div>
                <p className="font-medium text-navy">Where are my reports stored?</p>
                <p>In this browser’s localStorage for the demo only.</p>
              </div>
              <div>
                <p className="font-medium text-navy">Can a backend be added later?</p>
                <p>Yes. Data access is isolated in reportStore.js for future APIs.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
