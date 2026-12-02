export default function StatCard({ label, value, sub, color = 'ocean' }) {
  const colors = {
    ocean: 'from-ocean to-cyan',
    alert: 'from-alert to-red-400',
    safe: 'from-safe to-teal-400',
    warn: 'from-warn to-orange-300',
    navy: 'from-navy to-slate-600',
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 border border-slate-100 hover:shadow-lg transition">
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <p
        className={`text-3xl font-bold mt-1 bg-gradient-to-r ${colors[color] || colors.ocean} bg-clip-text text-transparent`}
      >
        {value}
      </p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}
