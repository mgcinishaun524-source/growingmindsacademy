import React, { useEffect, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import { divIcon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowUpRight, Compass, Layers } from 'lucide-react';
import { buildWhatsAppUrl, SCHOOL_IDENTITY } from '../data/academyData';

// Bulawayo Metropolitan Province, Zimbabwe — keyless OpenStreetMap/Esri tiles.
const BULAWAYO_CENTER: [number, number] = [-20.15, 28.5833];

const STREET_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const STREET_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors';

const SATELLITE_TILES =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
const SATELLITE_ATTRIBUTION =
  'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics';

// Branded navy/gold campus pin (no key, no external marker image dependency).
const CAMPUS_PIN = divIcon({
  className: 'gma-campus-pin',
  html: [
    '<svg width="34" height="46" viewBox="0 0 34 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '<path d="M17 1C8.2 1 1 8.1 1 16.9 1 28.4 17 45 17 45s16-16.6 16-28.1C33 8.1 25.8 1 17 1z" fill="#14264A" stroke="#C9A45C" stroke-width="2"/>',
    '<circle cx="17" cy="16.5" r="6" fill="#C9A45C"/>',
    '</svg>',
  ].join(''),
  iconSize: [34, 46],
  iconAnchor: [17, 45],
  popupAnchor: [0, -42],
});

const RecentreController: React.FC<{ trigger: number }> = ({ trigger }) => {
  const map = useMap();

  useEffect(() => {
    if (trigger === 0) return;
    map.setView(BULAWAYO_CENTER, 13);
  }, [map, trigger]);

  return null;
};

export const BulawayoMapPanel: React.FC = () => {
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [resetTrigger, setResetTrigger] = useState(0);

  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${BULAWAYO_CENTER[0]},${BULAWAYO_CENTER[1]}`;

  return (
    <div className="gma-surface-elevated overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-[#14264A]/12 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#C9A45C]">
            Campus Location · Bulawayo Map
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#14264A]">
            {SCHOOL_IDENTITY.location}
          </h2>
          <p className="mt-1 text-xs text-[#17243A]/65">
            {SCHOOL_IDENTITY.streetAddressPlaceholder}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              setMapTypeId((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))
            }
            className="gma-btn-white gma-btn-compact inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5 text-[#14264A]" aria-hidden="true" />
            <span>{mapTypeId === 'roadmap' ? 'Satellite View' : 'Street Map'}</span>
          </button>

          <button
            type="button"
            onClick={() => setResetTrigger((n) => n + 1)}
            className="gma-btn-white gma-btn-compact inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <Compass className="h-3.5 w-3.5 text-[#14264A]" aria-hidden="true" />
            <span>Recentre</span>
          </button>

          <a
            href={googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="gma-btn-navy gma-btn-compact inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold whitespace-nowrap"
          >
            <span>Open in Maps</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative h-[380px] sm:h-[440px] w-full overflow-hidden bg-[#E9E8E2]">
        <MapContainer
          center={BULAWAYO_CENTER}
          zoom={13}
          scrollWheelZoom={false}
          className="h-full w-full"
          style={{ isolation: 'isolate' }}
        >
          <TileLayer
            key={mapTypeId}
            url={mapTypeId === 'roadmap' ? STREET_TILES : SATELLITE_TILES}
            attribution={
              mapTypeId === 'roadmap' ? STREET_ATTRIBUTION : SATELLITE_ATTRIBUTION
            }
            maxZoom={19}
          />
          <Marker position={BULAWAYO_CENTER} icon={CAMPUS_PIN}>
            <Popup minWidth={230} maxWidth={270}>
              <div className="text-[#17243A]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9A45C]">
                  Admissions 2027
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#14264A]">
                  {SCHOOL_IDENTITY.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#17243A]/75">
                  Bulawayo, Zimbabwe. Exact gate coordinates and directions are
                  shared upon booking a campus visit.
                </p>
                <div className="mt-2.5 flex items-center gap-3 border-t border-[#14264A]/10 pt-2 text-xs font-semibold">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#14264A] underline hover:text-[#243D70]"
                  >
                    WhatsApp Office
                  </a>
                  <a
                    href={SCHOOL_IDENTITY.phoneHref}
                    className="text-[#17243A]/75 hover:text-[#14264A]"
                  >
                    {SCHOOL_IDENTITY.phoneDisplay}
                  </a>
                </div>
              </div>
            </Popup>
          </Marker>
          <RecentreController trigger={resetTrigger} />
        </MapContainer>
      </div>
    </div>
  );
};
