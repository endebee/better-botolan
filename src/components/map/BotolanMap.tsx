import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import {
  BOTOLAN_CENTER,
  BOTOLAN_ZOOM,
  categoryMeta,
  mapPoints,
  type PointCategory,
} from '../../data/mapPoints';
import {
  botolanFacilities,
  type FacilityType,
} from '../../data/criticalFacilities';

const LEAFLET_CSS =
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
const LEAFLET_JS =
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';

const FACILITY_META: Record<FacilityType, { label: string; color: string }> = {
  health: { label: 'Health facilities', color: '#0f766e' },
  school: { label: 'Schools', color: '#1f54c4' },
  police: { label: 'Police', color: '#b45309' },
};

// Minimal typings for the bits of Leaflet we use (loaded from CDN at runtime).
interface LeafletLayer {
  addTo(m: LeafletMap): LeafletLayer;
  bindPopup(html: string): LeafletLayer;
}
interface LeafletMap {
  setView(center: [number, number], zoom: number): LeafletMap;
  removeLayer(layer: LeafletLayer): void;
  remove(): void;
}
interface LeafletStatic {
  map(el: HTMLElement, opts?: Record<string, unknown>): LeafletMap;
  tileLayer(
    url: string,
    opts?: Record<string, unknown>
  ): { addTo(m: LeafletMap): void };
  marker(
    latlng: [number, number],
    opts?: Record<string, unknown>
  ): LeafletLayer;
  layerGroup(layers: LeafletLayer[]): LeafletLayer;
  divIcon(opts: Record<string, unknown>): unknown;
}
declare global {
  interface Window {
    L?: LeafletStatic;
  }
}

function loadLeaflet(): Promise<LeafletStatic> {
  return new Promise((resolve, reject) => {
    if (window.L) return resolve(window.L);
    if (!document.querySelector(`link[href="${LEAFLET_CSS}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = LEAFLET_CSS;
      document.head.appendChild(link);
    }
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${LEAFLET_JS}"]`
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(window.L!));
      existing.addEventListener('error', reject);
      return;
    }
    const script = document.createElement('script');
    script.src = LEAFLET_JS;
    script.async = true;
    script.onload = () =>
      window.L ? resolve(window.L) : reject(new Error('Leaflet failed'));
    script.onerror = () => reject(new Error('Leaflet failed to load'));
    document.body.appendChild(script);
  });
}

function pinIcon(L: LeafletStatic, color: string) {
  return L.divIcon({
    className: '',
    html: `<span style="display:inline-block;width:18px;height:18px;border-radius:50% 50% 50% 0;background:${color};transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.4)"></span>`,
    iconSize: [18, 18],
    iconAnchor: [9, 18],
    popupAnchor: [0, -18],
  });
}

function dotIcon(L: LeafletStatic, color: string) {
  return L.divIcon({
    className: '',
    html: `<span style="display:block;width:14px;height:14px;border-radius:50%;background:${color};border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)"></span>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -7],
  });
}

export default function BotolanMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const facLayerRef = useRef<LeafletLayer | null>(null);
  const [error, setError] = useState(false);
  const [showFacilities, setShowFacilities] = useState(false);
  // Keep latest toggle value readable inside the async init callback.
  const showRef = useRef(showFacilities);

  useEffect(() => {
    let cancelled = false;
    loadLeaflet()
      .then(L => {
        if (cancelled || !containerRef.current || mapRef.current) return;
        const map = L.map(containerRef.current, {
          scrollWheelZoom: false,
        }).setView(BOTOLAN_CENTER, BOTOLAN_ZOOM);
        mapRef.current = map;

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 18,
        }).addTo(map);

        // Hazard / evacuation markers (teardrop pins)
        mapPoints.forEach(p => {
          const color = categoryMeta[p.category].color;
          L.marker([p.lat, p.lng], { icon: pinIcon(L, color) })
            .addTo(map)
            .bindPopup(
              `<strong>${p.name}</strong>${
                p.description ? `<br/><span>${p.description}</span>` : ''
              }`
            );
        });

        // Critical-facility markers (round dots) in a toggleable layer group
        const facMarkers = botolanFacilities.map(f => {
          const meta = FACILITY_META[f.type];
          return L.marker([f.lat, f.lon], {
            icon: dotIcon(L, meta.color),
          }).bindPopup(
            `<strong>${f.name}</strong><br/><span>${meta.label}</span>`
          );
        });
        const group = L.layerGroup(facMarkers);
        facLayerRef.current = group;
        if (showRef.current) group.addTo(map);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      facLayerRef.current = null;
    };
  }, []);

  // Add / remove the facility layer when toggled (and keep showRef in sync).
  useEffect(() => {
    showRef.current = showFacilities;
    const map = mapRef.current;
    const layer = facLayerRef.current;
    if (!map || !layer) return;
    if (showFacilities) layer.addTo(map);
    else map.removeLayer(layer);
  }, [showFacilities]);

  const categories = Array.from(
    new Set(mapPoints.map(p => p.category))
  ) as PointCategory[];

  if (error) {
    return (
      <div className="flex h-72 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 text-sm text-gray-500">
        The map couldn&apos;t load. Please check your connection and try again.
      </div>
    );
  }

  return (
    <div>
      {/* Facility layer toggle */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-gray-500">
          Hazard points, plus Botolan&apos;s mapped critical facilities.
        </p>
        <button
          type="button"
          aria-pressed={showFacilities}
          onClick={() => setShowFacilities(v => !v)}
          className={
            'inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold transition-colors ' +
            (showFacilities
              ? 'border-primary-600 bg-primary-600 text-white'
              : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50')
          }
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {showFacilities ? 'Hide' : 'Show'} critical facilities (
          {botolanFacilities.length})
        </button>
      </div>

      <div
        ref={containerRef}
        className="h-[420px] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-[var(--bb-shadow-card)]"
        style={{ background: '#e9ecef' }}
      />

      {/* Legend */}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
        {categories.map(c => (
          <span
            key={c}
            className="flex items-center gap-1.5 text-xs text-gray-600"
          >
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: categoryMeta[c].color }}
            />
            {categoryMeta[c].label}
          </span>
        ))}
        {showFacilities &&
          (Object.keys(FACILITY_META) as FacilityType[]).map(t => (
            <span
              key={t}
              className="flex items-center gap-1.5 text-xs text-gray-600"
            >
              <span
                className="inline-block h-3 w-3 rounded-full ring-1 ring-white"
                style={{ backgroundColor: FACILITY_META[t].color }}
              />
              {FACILITY_META[t].label}
            </span>
          ))}
      </div>
    </div>
  );
}
