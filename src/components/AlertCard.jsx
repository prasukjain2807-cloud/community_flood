const typeStyles = {
  Critical: 'border-l-alert bg-red-50',
  High: 'border-l-warn bg-orange-50',
  'New Incident': 'border-l-ocean bg-sky-50',
  Safety: 'border-l-safe bg-teal-50',
};

export default function AlertCard({ alert }) {
  const date = new Date(alert.date).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div
      className={`rounded-xl border border-slate-100 border-l-4 p-5 shadow-sm ${
        typeStyles[alert.type] || 'border-l-slate-400 bg-white'
      }`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-600">{alert.type}</span>
        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">Sample data</span>
      </div>
      <h3 className="font-semibold text-navy text-lg">{alert.title}</h3>
      <p className="text-sm text-slate-600 mt-2">{alert.message}</p>
      <p className="text-xs text-slate-400 mt-2">
        {alert.location} · {date}
      </p>
      {alert.instructions?.length > 0 && (
        <ul className="mt-3 text-sm text-slate-700 list-disc list-inside space-y-1">
          {alert.instructions.map((i, idx) => (
            <li key={idx}>{i}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
