import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SeverityBadge from '../components/SeverityBadge';
import FloodMap from '../components/FloodMap';
import { getReportById } from '../data/reportStore';

export default function ReportDetails() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setReport(getReportById(id) || null);
  }, [id]);

  if (!report) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-navy">Report not found</h1>
        <Link to="/reports" className="text-ocean mt-4 inline-block">
          Back to reports
        </Link>
      </div>
    );
  }

  const date = new Date(report.date).toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const share = () => {
    const text = `${report.title} (${report.id}) – ${report.location}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/reports" className="text-sm text-ocean hover:underline">
        ← All reports
      </Link>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-slate-400">{report.id}</p>
          <h1 className="text-3xl font-bold text-navy mt-1">{report.title}</h1>
          <div className="flex flex-wrap gap-2 mt-3">
            <SeverityBadge severity={report.severity} />
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 border">{report.status}</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 border">{report.floodType}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={share}
          className="px-4 py-2 rounded-xl bg-ocean text-white text-sm font-medium hover:bg-navy"
        >
          {copied ? 'Copied!' : 'Share report'}
        </button>
      </div>

      <p className="mt-4 text-slate-500 text-sm">
        {report.location} · {date} · {report.confirmations} community confirmations
      </p>

      {report.images?.length > 0 && (
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          {report.images.map((src, i) => (
            <img key={i} src={src} alt="" className="rounded-2xl w-full h-56 object-cover border" />
          ))}
        </div>
      )}

      <div className="mt-8 bg-white rounded-2xl border border-slate-100 shadow-md p-6">
        <h2 className="font-semibold text-navy mb-2">Description</h2>
        <p className="text-sm text-slate-600">{report.description}</p>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div className="bg-lightbg rounded-xl p-3">
            <p className="text-xs text-slate-400">Road blocked</p>
            <p className="font-medium">{report.roadBlocked ? 'Yes' : 'No'}</p>
          </div>
          <div className="bg-lightbg rounded-xl p-3">
            <p className="text-xs text-slate-400">Houses affected</p>
            <p className="font-medium">{report.housesAffected ? 'Yes' : 'No'}</p>
          </div>
          <div className="bg-lightbg rounded-xl p-3">
            <p className="text-xs text-slate-400">People stranded</p>
            <p className="font-medium">{report.peopleStranded ? 'Yes' : 'No'}</p>
          </div>
          <div className="bg-lightbg rounded-xl p-3">
            <p className="text-xs text-slate-400">Assistance needed</p>
            <p className="font-medium">{report.assistanceRequired ? 'Yes' : 'No'}</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="font-semibold text-navy mb-3">Map location</h2>
        <FloodMap reports={[report]} height="h-[320px]" />
      </div>
    </div>
  );
}
