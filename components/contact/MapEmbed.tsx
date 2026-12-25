'use client';

import { useMemo } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import type { PagesContent, SiteConfig } from '@/types';
import { useEffect, useRef } from 'react';

const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

export default function MapEmbed({
  className = '',
  heightClass = 'h-[380px] sm:h-[430px]',
}: {
  className?: string;
  heightClass?: string;
}) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const coords = typedSite.mapCoordinates;

  const pinSvgHtml = useMemo(
    () => `
      <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-92%);">
        <div style="background:#16283E;color:#FAF7F1;border:2px solid #C69B4B;border-radius:999px;padding:6px 12px;font-size:11px;font-weight:700;letter-spacing:0.08em;white-space:nowrap;box-shadow:0 10px 24px rgba(15,28,44,0.35);">
          SAROVAR ELITE · NH 48
        </div>
        <div style="width:2px;height:10px;background:#C69B4B;"></div>
        <div style="width:12px;height:12px;border-radius:999px;background:#9E4B28;border:2.5px solid #FAF7F1;box-shadow:0 2px 8px rgba(0,0,0,0.35);"></div>
      </div>
    `,
    [],
  );

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || !coords) return;

    let mapInstance: import('leaflet').Map | null = null;
    let cancelled = false;

    import('leaflet').then((LModule) => {
      if (cancelled || !mapContainerRef.current) return;
      const L = LModule.default;

      mapInstance = L.map(mapContainerRef.current, {
        center: [coords.lat, coords.lng],
        zoom: 15,
        scrollWheelZoom: false,
      });

      // Base: Esri World Light Gray Canvas (matches sunlit limestone aesthetic)
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri',
          maxZoom: 19,
        },
      ).addTo(mapInstance);

      // Reference overlay: Road & Locality Labels (NH 48 / Grid Rd / Kabilpore)
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: '&copy; Esri',
          maxZoom: 19,
        },
      ).addTo(mapInstance);

      const icon = L.divIcon({
        html: pinSvgHtml,
        className: '',
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const safeMapsLink = typedSite.googleMapsUrl
        ? `<a href="${typedSite.googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:8px;color:#9E4B28;font-weight:600;text-decoration:underline;">${typedPages.home.location.directionsText} &rarr;</a>`
        : '';

      L.marker([coords.lat, coords.lng], { icon })
        .addTo(mapInstance)
        .bindPopup(
          `<div style="font-family:var(--font-sans);max-width:230px;padding:4px 2px;">
            <strong style="font-size:14px;color:#16283E;">${typedSite.name}</strong>
            <p style="margin:4px 0 0;font-size:12px;line-height:1.45;color:#373D46;">${typedSite.address}</p>
            ${safeMapsLink}
          </div>`,
        );
    });

    return () => {
      cancelled = true;
      if (mapInstance) {
        mapInstance.remove();
        mapInstance = null;
      }
    };
  }, [coords, pinSvgHtml]);

  if (!coords) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-3xl p-8 text-center ${heightClass} ${className}`.trim()}
        style={{
          backgroundColor: 'var(--surface-limestone)',
          border: '1px solid var(--border-warm)',
        }}
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full"
          style={{
            backgroundColor: 'var(--brand-prussian)',
            color: 'var(--accent-brass-bright)',
          }}
        >
          <MapPin size={22} aria-hidden="true" />
        </div>
        <h3
          className="mt-4 font-display text-2xl font-semibold"
          style={{ color: 'var(--brand-prussian)' }}
        >
          {typedSite.name}
        </h3>
        <p className="mt-2 max-w-md text-sm" style={{ color: 'var(--ink-secondary)' }}>
          {typedSite.address}
        </p>
        {typedSite.googleMapsUrl && (
          <a
            href={typedSite.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-prussian mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--brand-prussian)',
              color: 'var(--surface-alabaster)',
            }}
          >
            <span>{typedPages.home.location.directionsText}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl ${heightClass} ${className}`.trim()}
      style={{
        isolation: 'isolate',
        zIndex: 1,
        border: '1px solid var(--border-warm)',
        boxShadow: 'var(--shadow-card)',
        backgroundColor: 'var(--surface-limestone)',
      }}
    >
      <div ref={mapContainerRef} className="h-full w-full" aria-label={`Map showing ${typedSite.name}`} />
    </div>
  );
}
