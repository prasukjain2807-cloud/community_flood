import { useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import SeverityBadge from '../components/SeverityBadge';
import { getReports, updateReportStatus } from '../data/reportStore';

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);

  const refresh = () => setReports(getReports());

  useEffect(() => {
    refresh();
  }, []);

  const pending = reports.filter((r) => r.status === 'Pending').length;
  const verified = reports.filter((r) => r.status === 'Verified').length;
  const critical = reports.filter((r) => r.severity === 'Critical').length;
  const resolved = reports.filter((r) => r.status === 'Resolved').length;

  const setStatus = (id, status) => {
    updateReportStatus(id, status);
    refresh();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-navy">Admin Dashboard</h1>
      <p className="text-sm text-slate-500 mt-1">
        Frontend demo controls. Status changes save to localStorage only.
      </p>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label="Total" value={reports.length} color="navy" />
        <StatCard label="Pending" value={pending} color="warn" />
        <StatCard label="Verified" value={verified} color="ocean" />
        <StatCard label="Critical" value={critical} color="alert" />
        <StatCard label="Resolved" value={resolved} color="safe" />
      </div>

      <div className="mt-8 bg-white rounded-2xl border shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="font-semibold text-navy">Reports management</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-lightbg text-left">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {reports.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                  <td className="px-4 py-3 max-w-xs truncate">{r.title}</td>
                  <td className="px-4 py-3">
                    <SeverityBadge severity={r.severity} />
                  </td>
                  <td className="px-4 py-3">{r.status}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {['Pending', 'Verified', 'Active', 'Resolved'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setStatus(r.id, s)}
                          className="text-xs px-2 py-1 rounded-lg border hover:bg-ocean hover:text-white transition"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border shadow-md p-6">
          <h2 className="font-semibold text-navy mb-2">User management</h2>
          <p className="text-sm text-slate-500">Placeholder for future backend user roles.</p>
        </div>
        <div className="bg-white rounded-2xl border shadow-md p-6">
          <h2 className="font-semibold text-navy mb-2">Alert management</h2>
          <p className="text-sm text-slate-500">
            Sample alerts live in <code className="text-xs">sampleAlerts.js</code>. Wire to an API later.
          </p>
        </div>
      </div>
    </div>
  );
}
