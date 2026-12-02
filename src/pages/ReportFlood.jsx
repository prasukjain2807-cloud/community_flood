import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addReport, generateReportId } from '../data/reportStore';

const initial = {
  title: '',
  floodType: 'Urban Flooding',
  severity: 'Moderate',
  location: '',
  lat: '',
  lng: '',
  description: '',
  roadBlocked: 'No',
  housesAffected: 'No',
  peopleStranded: 'No',
  assistanceRequired: 'No',
};

export default function ReportFlood() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);
  const [locating, setLocating] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setErrors((e) => ({ ...e, location: 'Geolocation not supported' }));
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((f) => ({
          ...f,
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6),
          location: f.location || 'Current location (detected)',
        }));
        setLocating(false);
      },
      () => {
        setErrors((e) => ({ ...e, location: 'Could not detect location' }));
        setLocating(false);
      }
    );
  };

  const onFiles = (e) => {
    const files = Array.from(e.target.files || []);
    const next = [...images, ...files].slice(0, 5);
    setImages(next);
    setPreviews(next.map((f) => URL.createObjectURL(f)));
  };

  const removeImage = (idx) => {
    setImages((imgs) => imgs.filter((_, i) => i !== idx));
    setPreviews((p) => {
      URL.revokeObjectURL(p[idx]);
      return p.filter((_, i) => i !== idx);
    });
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.location.trim()) e.location = 'Location is required';
    if (!form.lat || !form.lng) e.coords = 'Latitude and longitude are required';
    if (!form.description.trim()) e.description = 'Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    const id = generateReportId();
    const report = {
      id,
      title: form.title.trim(),
      floodType: form.floodType,
      severity: form.severity,
      location: form.location.trim(),
      lat: parseFloat(form.lat),
      lng: parseFloat(form.lng),
      description: form.description.trim(),
      images: previews.length
        ? previews
        : ['https://images.unsplash.com/photo-1547683905-f686c441e1e1?w=800'],
      roadBlocked: form.roadBlocked === 'Yes',
      housesAffected: form.housesAffected === 'Yes',
      peopleStranded: form.peopleStranded === 'Yes',
      assistanceRequired: form.assistanceRequired === 'Yes',
      date: new Date().toISOString(),
      status: 'Pending',
      confirmations: 0,
    };

    addReport(report);
    setSuccess(id);
    setForm(initial);
    setImages([]);
    setPreviews([]);
  };

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
          <div className="w-16 h-16 rounded-full bg-safe/20 text-safe flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>
          <h1 className="text-2xl font-bold text-navy mt-4">Report submitted</h1>
          <p className="text-slate-600 mt-2">
            Your demonstration report ID is{' '}
            <span className="font-mono font-semibold text-ocean">{success}</span>
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Stored in this browser only (localStorage). Not a live emergency system.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              onClick={() => navigate(`/reports/${success}`)}
              className="px-5 py-2.5 rounded-xl bg-ocean text-white font-medium"
            >
              View report
            </button>
            <button
              type="button"
              onClick={() => setSuccess(null)}
              className="px-5 py-2.5 rounded-xl border border-slate-200"
            >
              Submit another
            </button>
          </div>
        </div>
      </div>
    );
  }

  const field =
    'w-full rounded-xl border border-slate-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-ocean/40 focus:border-ocean';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-navy">Report a Flood</h1>
      <p className="text-slate-500 mt-1 text-sm">Frontend demo form — data saved locally in your browser.</p>

      <form onSubmit={submit} className="mt-8 bg-white rounded-2xl shadow-md border border-slate-100 p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Report Title *</label>
          <input name="title" value={form.title} onChange={update} className={field} placeholder="e.g. Waterlogging near ORR" />
          {errors.title && <p className="text-alert text-xs mt-1">{errors.title}</p>}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Flood Type</label>
            <select name="floodType" value={form.floodType} onChange={update} className={field}>
              <option>Urban Flooding</option>
              <option>Flash Flood</option>
              <option>Waterlogging</option>
              <option>River Overflow</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Severity Level</label>
            <select name="severity" value={form.severity} onChange={update} className={field}>
              <option>Critical</option>
              <option>High</option>
              <option>Moderate</option>
              <option>Low</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Location *</label>
          <input name="location" value={form.location} onChange={update} className={field} placeholder="Area, landmark, city" />
          {errors.location && <p className="text-alert text-xs mt-1">{errors.location}</p>}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Latitude *</label>
            <input name="lat" value={form.lat} onChange={update} className={field} placeholder="12.97" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Longitude *</label>
            <input name="lng" value={form.lng} onChange={update} className={field} placeholder="77.59" />
          </div>
        </div>
        {errors.coords && <p className="text-alert text-xs">{errors.coords}</p>}
        <button type="button" onClick={detectLocation} disabled={locating} className="text-sm text-ocean font-medium hover:underline">
          {locating ? 'Detecting…' : '📍 Detect current location'}
        </button>

        <div>
          <label className="block text-sm font-medium mb-1">Description *</label>
          <textarea name="description" value={form.description} onChange={update} rows={4} className={field} placeholder="What is happening?" />
          {errors.description && <p className="text-alert text-xs mt-1">{errors.description}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Photographs (up to 5)</label>
          <input type="file" accept="image/*" multiple onChange={onFiles} className="text-sm" />
          {previews.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-3">
              {previews.map((src, i) => (
                <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 bg-alert text-white w-6 h-6 rounded-full text-xs">
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {[
            ['roadBlocked', 'Road Blocked'],
            ['housesAffected', 'Houses Affected'],
            ['peopleStranded', 'People Stranded'],
            ['assistanceRequired', 'Assistance Required'],
          ].map(([name, label]) => (
            <div key={name}>
              <label className="block text-sm font-medium mb-1">{label}</label>
              <select name={name} value={form[name]} onChange={update} className={field}>
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>
          ))}
        </div>

        <button type="submit" className="w-full py-3 rounded-xl bg-ocean text-white font-semibold hover:bg-navy transition">
          Submit Report
        </button>
      </form>
    </div>
  );
}
