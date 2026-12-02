import { Link } from 'react-router-dom';
import SeverityBadge from './SeverityBadge';

export default function ReportCard({ report }) {
  const img =
    report.images?.[0] || 'https://images.unsplash.com/photo-1547683905-f686c441e1e1?w=400';
  const date = new Date(report.date).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <Link
      to={`/reports/${report.id}`}
      className="block bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition"
    >
      <div className="aspect-video bg-slate-100 relative">
        <img src={img} alt="" className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3">
          <SeverityBadge severity={report.severity} />
        </div>
        <span className="absolute top-3 right-3 text-xs bg-navy/80 text-white px-2 py-1 rounded-lg">
          {report.status}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-navy line-clamp-2">{report.title}</h3>
        <p className="text-sm text-slate-500 mt-1">{report.location}</p>
        <div className="flex items-center justify-between mt-3 text-xs text-slate-400">
          <span>{report.floodType}</span>
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}
