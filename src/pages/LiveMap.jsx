import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import FloodMap from '../components/FloodMap';
import SeverityBadge from '../components/SeverityBadge';
import { getReports } from '../data/reportStore';

export default function LiveMap() {
  const [reports, setReports] = useState([]);
  const [severity, setSeverity] = useState('All');
  const [search, setSearch] = useState('');
  const [view, setView] = useState('map');

  useEffect(() => {
    setReports(getReports());
  }, []);

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      const matchSev = severity === 'All' || r.severity === severity;
      const q = search.toLowerCase();
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      return matchSev && matchQ;
    });
  }, [reports, severity, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-navy">Live Flood Map</h1>
          <p className="text-sm text-slate-500 mt-1">
            Demonstration markers for Bengaluru. Not confirmed live conditions.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setView('map')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${view === 'map' ? 'bg-ocean text-white' : 'bg-white border'}`}
          >
            Map
          </button>
          <button
            type="button"
            onClick={() => setView('list')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${view === 'list' ? 'bg-ocean text-white' : 'bg-white border'}`}
          >
            List
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search location or title…"
          className="flex-1 min-w-[200px] rounded-xl border border-slate-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-ocean/40"
        />
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-2.5"
        >
          <option>All</option>
          <option>Critical</option>
          <option>High</option>
          <option>Moderate</option>
          <option>Low</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-3 mb-4 text-xs">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-alert" /> Critical</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-warn" /> High</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-400" /> Moderate</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-safe" /> Low</span>
      </div>

      {view === 'map' ? (
        <FloodMap reports={filtered} height="h-[520px]" />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-md divide-y">
          {filtered.length === 0 && (
            <p className="p-6 text-slate-500 text-sm">No incidents match your filters.</p>
          )}
          {filtered.map((r) => (
            <Link
              key={r.id}
              to={`/reports/${r.id}`}
              className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-lightbg transition"
            >
              <div>
                <p className="font-semibold text-navy">{r.title}</p>
                <p className="text-sm text-slate-500">{r.location}</p>
              </div>
              <SeverityBadge severity={r.severity} />
            </Link>
          ))}
        </div>
      )}

      <p className="mt-4 text-xs text-slate-400">
        Showing {filtered.length} of {reports.length} demonstration reports.
      </p>
    </div>
  );
}
