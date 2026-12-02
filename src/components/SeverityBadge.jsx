const styles = {
  Critical: 'bg-alert/15 text-alert border-alert/30',
  High: 'bg-warn/20 text-orange-800 border-warn/40',
  Moderate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  Low: 'bg-safe/15 text-safe border-safe/30',
};

export default function SeverityBadge({ severity }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        styles[severity] || 'bg-gray-100 text-gray-700'
      }`}
    >
      {severity}
    </span>
  );
}
