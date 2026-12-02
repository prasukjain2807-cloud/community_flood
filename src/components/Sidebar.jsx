import { NavLink } from 'react-router-dom';

const items = [
  { to: '/dashboard', label: 'Overview' },
  { to: '/reports', label: 'My Reports' },
  { to: '/report', label: 'New Report' },
  { to: '/alerts', label: 'Alerts' },
  { to: '/map', label: 'Live Map' },
];

export default function Sidebar({ title = 'Dashboard' }) {
  return (
    <aside className="w-full md:w-56 shrink-0 bg-white rounded-2xl shadow-md border border-slate-100 p-4 h-fit">
      <h2 className="font-semibold text-navy mb-4 px-2">{title}</h2>
      <nav className="space-y-1">
        {items.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm font-medium transition ${
                isActive ? 'bg-ocean text-white' : 'text-slate-600 hover:bg-lightbg'
              }`
            }
          >
            {i.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
