import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Sidebar from '../components/Sidebar';
import SeverityBadge from '../components/SeverityBadge';
import { getReports } from '../data/reportStore';

export default function Dashboard() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    setReports(getReports());
  }, []);

  const active = reports.filter((r) => r.status === 'Active' || r.status === 'Pending').length;
  const resolved = reports.filter((r) => r.status === 'Resolved').length;
  const recent = reports.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col md:flex-row gap-6">
        <Sidebar title="User Dashboard" />
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-navy">Dashboard</h1>
          <p className="text-sm text-slate-500">Demo overview of reports stored in this browser.</p>

          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total reports" value={reports.length} color="navy" />
            <StatCard label="Active / pending" value={active} color="ocean" />
            <StatCard label="Resolved" value={resolved} color="safe" />
            <StatCard label="My reports" value={reports.filter((r) => r.status === 'Pending').length} color="warn" />
          </div>

          <div className="mt-8 bg-white rounded-2xl border shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-navy">Recent activity</h2>
              <Link to="/report" className="text-sm text-ocean font-medium">
                New report
              </Link>
            </div>
            <div className="divide-y">
              {recent.map((r) => (
                <Link
                  key={r.id}
                  to={`/reports/${r.id}`}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 hover:bg-lightbg px-2 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-sm text-navy">{r.title}</p>
                    <p className="text-xs text-slate-400">{r.id} · {r.status}</p>
                  </div>
                  <SeverityBadge severity={r.severity} />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 bg-white rounded-2xl border shadow-md p-6">
            <h2 className="font-semibold text-navy mb-2">Profile (demo)</h2>
            <p className="text-sm text-slate-600">Guest user · local demonstration session</p>
          </div>
        </div>
      </div>
    </div>
  );
}
