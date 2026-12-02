import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy text-white/90 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-semibold text-lg mb-3">
              <span className="w-8 h-8 rounded-lg bg-ocean flex items-center justify-center text-sm">FW</span>
              FloodWatch
            </div>
            <p className="text-sm text-white/70">
              Community-driven flood reporting and alerts. Report. Alert. Protect.
            </p>
            <p className="text-xs text-white/50 mt-3">
              Demo data only — not official emergency services.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/map" className="hover:text-cyan">Live Map</Link></li>
              <li><Link to="/report" className="hover:text-cyan">Report a Flood</Link></li>
              <li><Link to="/reports" className="hover:text-cyan">All Reports</Link></li>
              <li><Link to="/alerts" className="hover:text-cyan">Alerts</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/safety" className="hover:text-cyan">Safety Guide</Link></li>
              <li><Link to="/community" className="hover:text-cyan">Community</Link></li>
              <li><Link to="/about" className="hover:text-cyan">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-cyan">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/login" className="hover:text-cyan">Login</Link></li>
              <li><Link to="/signup" className="hover:text-cyan">Sign Up</Link></li>
              <li><Link to="/dashboard" className="hover:text-cyan">User Dashboard</Link></li>
              <li><Link to="/admin" className="hover:text-cyan">Admin</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-center text-sm text-white/50">
          © {new Date().getFullYear()} FloodWatch — College engineering project demonstration.
        </div>
      </div>
    </footer>
  );
}
