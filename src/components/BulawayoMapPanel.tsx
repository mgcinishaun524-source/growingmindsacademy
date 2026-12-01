import React, { useCallback, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, Compass, Layers, MapPin } from 'lucide-react';
import { buildWhatsAppUrl, SCHOOL_IDENTITY } from '../data/academyData';
import { BrandWordmark } from './BrandWordmarkText';

const BULAWAYO_CENTER = { lat: -20.15, lng: 28.5833 } as const;
const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

const MAP_CONTAINER_ID = 'gma-bulawayo-map';

interface BulawayoInteractiveMapProps {
  mapTypeId: 'roadmap' | 'hybrid';
  resetTrigger: number;
}

const CampusMarker: React.FC = () => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={BULAWAYO_CENTER}
        title="Growing Minds Academy — Bulawayo, Zimbabwe"
        onClick={handleMarkerClick}
      >
        <Pin
          background="#14264A"
          borderColor="#C9A45C"
          glyphColor="#C9A45C"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#17243A]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9A45C]">
              Admissions 2027
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#14264A]">
              {SCHOOL_IDENTITY.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#17243A]/75">
              Bulawayo, Zimbabwe. Exact gate coordinates and directions are shared upon booking a campus visit.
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
        </InfoWindow>
      )}
    </>
  );
};

const MapCameraController: React.FC<{ resetTrigger: number }> = ({
  resetTrigger,
}) => {
  const map = useMap(MAP_CONTAINER_ID);

  React.useEffect(() => {
    if (!map || resetTrigger === 0) return;
    map.panTo(BULAWAYO_CENTER);
    map.setZoom(13);
  }, [map, resetTrigger]);

  return null;
};

const BulawayoMapCanvas: React.FC<BulawayoInteractiveMapProps> = ({
  mapTypeId,
  resetTrigger,
}) => {
  const isLoaded = useApiIsLoaded();
  const status = useApiLoadingStatus();

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#14264A] p-8 text-center text-[#FAFAF7]">
        <MapPin className="h-7 w-7 text-[#C9A45C]" aria-hidden="true" />
        <p className="mt-3 font-display text-2xl text-[#FAFAF7]">
          Interactive map unavailable
        </p>
        <p className="mt-2 max-w-md text-sm text-[#FAFAF7]/75">
          Unable to load Google Maps right now. Please check your connection or open Bulawayo directly in Google Maps using the button above.
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      {!isLoaded && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#E9E8E2]/80 text-xs font-semibold text-[#14264A]">
          Loading Bulawayo interactive map…
        </div>
      )}
      <GoogleMap
        id={MAP_CONTAINER_ID}
        mapId="DEMO_MAP_ID"
        defaultCenter={BULAWAYO_CENTER}
        defaultZoom={13}
        mapTypeId={mapTypeId}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={true}
        fullscreenControl={true}
        zoomControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <CampusMarker />
        <MapCameraController resetTrigger={resetTrigger} />
      </GoogleMap>
    </div>
  );
};

export const BulawayoMapPanel: React.FC = () => {
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [resetTrigger, setResetTrigger] = useState(0);

  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${BULAWAYO_CENTER.lat},${BULAWAYO_CENTER.lng}`;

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
        {GOOGLE_MAPS_API_KEY ? (
          <APIProvider
            apiKey={GOOGLE_MAPS_API_KEY}
            libraries={['marker']}
            language="en"
            region="ZW"
          >
            <BulawayoMapCanvas
              mapTypeId={mapTypeId}
              resetTrigger={resetTrigger}
            />
          </APIProvider>
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[#14264A] p-7 sm:p-10 text-[#FAFAF7]">
            <div className="flex items-center justify-between text-xs text-[#FAFAF7]/70 tabular-nums">
              <span>20.1500° S · 28.5833° E</span>
              <span>Bulawayo Metropolitan Province</span>
            </div>
            <div className="my-auto max-w-md">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C9A45C] mb-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>
                  <BrandWordmark className="text-[1.22em]" /> · Bulawayo
                </span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAF7] leading-tight">
                Campus Visits & Directions
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAFAF7]/75">
                Interactive map requires a configured Google Maps API key. You can still view Bulawayo in Google Maps directly using “Open in Maps” above.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FAFAF7]/15 pt-4 text-xs text-[#FAFAF7]/70">
              <span>Direct campus directions shared on visit booking</span>
              <span className="tabular-nums text-[#C9A45C]">
                {SCHOOL_IDENTITY.phoneDisplay}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
