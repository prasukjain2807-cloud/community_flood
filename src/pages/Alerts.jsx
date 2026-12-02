import AlertCard from '../components/AlertCard';
import { sampleAlerts } from '../data/sampleAlerts';

export default function Alerts() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-navy">Emergency Alert Centre</h1>
      <div className="mt-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm px-4 py-3">
        All alerts on this page are <strong>sample demonstration data</strong> only. They do not
        represent official emergency notifications.
      </div>

      <div className="mt-8 space-y-4">
        {sampleAlerts.map((a) => (
          <AlertCard key={a.id} alert={a} />
        ))}
      </div>
    </div>
  );
}
