import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Link } from 'react-router-dom';
import { severityColors } from '../data/sampleReports';
import SeverityBadge from './SeverityBadge';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function createIcon(color) {
  return L.divIcon({
    className: '',
    html: `<div style="
      background:${color};
      width:18px;height:18px;
      border-radius:50%;
      border:3px solid white;
      box-shadow:0 2px 6px rgba(0,0,0,0.35);
    "></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

function FitBounds({ reports }) {
  const map = useMap();
  useEffect(() => {
    if (!reports.length) return;
    const bounds = L.latLngBounds(reports.map((r) => [r.lat, r.lng]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
  }, [reports, map]);
  return null;
}

export default function FloodMap({ reports = [], height = 'h-[420px]' }) {
  const center = [12.97, 77.59];

  return (
    <div className={`${height} w-full rounded-2xl overflow-hidden shadow-md border border-slate-200`}>
      <MapContainer center={center} zoom={11} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds reports={reports} />
        {reports.map((r) => (
          <Marker
            key={r.id}
            position={[r.lat, r.lng]}
            icon={createIcon(severityColors[r.severity] || '#168AAD')}
          >
            <Popup>
              <div className="text-sm min-w-[180px]">
                <p className="font-semibold text-navy">{r.title}</p>
                <p className="text-slate-500 text-xs mt-1">{r.location}</p>
                <div className="mt-2">
                  <SeverityBadge severity={r.severity} />
                </div>
                <Link
                  to={`/reports/${r.id}`}
                  className="inline-block mt-2 text-ocean font-medium text-xs hover:underline"
                >
                  View details →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
