import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import ReportCard from '../components/ReportCard';
import FloodMap from '../components/FloodMap';
import { getReports } from '../data/reportStore';

export default function Home() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    setReports(getReports());
  }, []);

  const active = reports.filter((r) => r.status === 'Active' || r.status === 'Verified').length;
  const critical = reports.filter((r) => r.severity === 'Critical').length;
  const recent = reports.slice(0, 3);

  return (
    <div>
      <section className="relative bg-gradient-to-br from-navy via-navy to-ocean text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_50%,#22B8CF,transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="text-cyan font-medium mb-3">Report. Alert. Protect.</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
            Stay Ahead of Floods. Keep Your Community Safe.
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Report waterlogging, monitor flood hotspots and protect your community with real-time
            community-driven information.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/report"
              className="px-6 py-3 rounded-xl bg-cyan text-navy font-semibold shadow-lg hover:bg-white transition"
            >
              Report a Flood
            </Link>
            <Link
              to="/map"
              className="px-6 py-3 rounded-xl border-2 border-white/40 font-semibold hover:bg-white/10 transition"
            >
              Explore Live Map
            </Link>
          </div>
          <p className="mt-6 text-xs text-white/50">
            Map and reports use demonstration data for Bengaluru locations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Total Reports" value={reports.length} color="navy" />
          <StatCard label="Active Incidents" value={active} color="ocean" />
          <StatCard label="Critical" value={critical} color="alert" />
          <StatCard label="Communities" value="5+" sub="Bengaluru demo areas" color="safe" />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center mb-10">How FloodWatch Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: '1', title: 'Report', text: 'Share location, severity, photos and impact details from your phone or desktop.' },
            { step: '2', title: 'Alert', text: 'Community and demo alerts highlight high-risk zones so people can act early.' },
            { step: '3', title: 'Protect', text: 'Use the live map, safety guide and updates to keep families and neighbours safe.' },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 text-center hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-full bg-ocean text-white font-bold text-xl flex items-center justify-center mx-auto">
                {item.step}
              </div>
              <h3 className="mt-4 font-semibold text-lg text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/60 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-navy">Recent Flood Reports</h2>
            <Link to="/reports" className="text-ocean font-medium hover:underline text-sm">
              View all →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recent.map((r) => (
              <ReportCard key={r.id} report={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2">Interactive Map Preview</h2>
        <p className="text-slate-500 mb-6 text-sm">
          Demonstration markers around Bengaluru (Bellandur, Marathahalli, Hebbal, Yelahanka, Silk Board).
        </p>
        <FloodMap reports={reports} />
        <div className="mt-4 text-center">
          <Link
            to="/map"
            className="inline-flex px-5 py-2.5 rounded-xl bg-ocean text-white font-medium hover:bg-navy transition"
          >
            Open full Live Map
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
          <h3 className="font-bold text-xl text-navy mb-4">Flood Safety Tips</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>• Never walk or drive through moving flood water.</li>
            <li>• Move valuables and documents to higher shelves.</li>
            <li>• Keep a charged phone and emergency contacts list.</li>
            <li>• Follow official advisories when available.</li>
          </ul>
          <Link to="/safety" className="inline-block mt-4 text-ocean font-medium text-sm hover:underline">
            Full safety guide →
          </Link>
        </div>
        <div className="bg-gradient-to-br from-ocean to-cyan rounded-2xl p-6 shadow-md text-white">
          <h3 className="font-bold text-xl mb-4">Community Participation</h3>
          <p className="text-white/90 text-sm">
            Every verified report helps neighbours avoid danger. Join as a volunteer, share updates, and
            strengthen local resilience.
          </p>
          <Link
            to="/community"
            className="inline-block mt-5 px-4 py-2 bg-white text-navy rounded-lg font-semibold text-sm hover:bg-lightbg transition"
          >
            Join the community
          </Link>
        </div>
      </section>
    </div>
  );
}
