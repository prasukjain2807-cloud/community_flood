import { useEffect, useMemo, useState } from 'react';
import ReportCard from '../components/ReportCard';
import { getReports } from '../data/reportStore';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState('All');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setReports(getReports());
  }, []);

  const filtered = useMemo(() => {
    let list = reports.filter((r) => {
      const q = search.toLowerCase();
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.floodType.toLowerCase().includes(q);
      const matchSev = severity === 'All' || r.severity === severity;
      const matchStatus = status === 'All' || r.status === status;
      return matchQ && matchSev && matchStatus;
    });
    list = [...list].sort((a, b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return sort === 'newest' ? db - da : da - db;
    });
    return list;
  }, [reports, search, severity, status, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-navy">All Reports</h1>
      <p className="text-sm text-slate-500 mt-1">
        Sample and locally submitted demonstration reports. Not official flood data.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, location, type…"
          className="flex-1 min-w-[200px] rounded-xl border border-slate-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-ocean/40"
        />
        <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="rounded-xl border px-3 py-2.5">
          <option value="All">All severity</option>
          <option>Critical</option>
          <option>High</option>
          <option>Moderate</option>
          <option>Low</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border px-3 py-2.5">
          <option value="All">All status</option>
          <option>Active</option>
          <option>Verified</option>
          <option>Pending</option>
          <option>Resolved</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl border px-3 py-2.5">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <p className="mt-4 text-sm text-slate-500">{filtered.length} report(s)</p>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((r) => (
          <ReportCard key={r.id} report={r} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-slate-500 py-12">No reports match your filters.</p>
      )}
    </div>
  );
}
