"use client";

import { useState, useRef } from "react";
import Map, {
  Marker,
  Popup,
  NavigationControl,
  type MapRef,
} from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN as string;

type Site = {
  name: string;
  lat: number;
  lng: number;
  detail: string;
  pilot?: boolean;
};

const SITES: Site[] = [
  {
    name: "Sebastopol",
    lat: 38.4021,
    lng: -122.8239,
    detail: "Pilot micro-community · 12 units · 10 acres allocated",
    pilot: true,
  },
  {
    name: "Santa Rosa",
    lat: 38.4404,
    lng: -122.7141,
    detail: "Regional partner network hub",
  },
  {
    name: "Petaluma",
    lat: 38.2324,
    lng: -122.6367,
    detail: "Landowner pipeline · 3 properties under review",
  },
  {
    name: "Healdsburg",
    lat: 38.6102,
    lng: -122.8694,
    detail: "Regenerative design partnership candidate",
  },
];

export default function SonomaMap() {
  const mapRef = useRef<MapRef | null>(null);
  const [selected, setSelected] = useState<Site | null>(null);

  if (!MAPBOX_TOKEN) {
    return (
      <div
        style={{
          height: "100%",
          width: "100%",
          background: "#F1ECE3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#5C5447",
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.8rem",
          padding: 16,
          textAlign: "center",
        }}
      >
        Missing NEXT_PUBLIC_MAPBOX_TOKEN
      </div>
    );
  }

  return (
    <Map
      ref={mapRef}
      mapboxAccessToken={MAPBOX_TOKEN}
      initialViewState={{
        longitude: -122.85,
        latitude: 38.5,
        zoom: 9.2,
      }}
      style={{ width: "100%", height: "100%" }}
      mapStyle="mapbox://styles/mapbox/outdoors-v12"
      attributionControl={false}
    >
      <NavigationControl position="top-right" showCompass={false} />

      {SITES.map((site) => (
        <Marker
          key={site.name}
          longitude={site.lng}
          latitude={site.lat}
          anchor="bottom"
          onClick={(e) => {
            e.originalEvent.stopPropagation();
            setSelected(site);
            mapRef.current?.flyTo({
              center: [site.lng, site.lat],
              zoom: 11,
              duration: 800,
            });
          }}
        >
          <Pin pilot={site.pilot} />
        </Marker>
      ))}

      {selected && (
        <Popup
          longitude={selected.lng}
          latitude={selected.lat}
          anchor="top"
          onClose={() => setSelected(null)}
          closeButton
          closeOnClick={false}
          offset={12}
          maxWidth="240px"
        >
          <div
            style={{
              fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
              padding: "2px 4px 4px",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#2A2520",
                marginBottom: 4,
              }}
            >
              {selected.name}
              {selected.pilot && (
                <span
                  style={{
                    marginLeft: 6,
                    fontFamily:
                      "var(--font-geist-mono), monospace",
                    fontSize: 9,
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#C18B3F",
                    border: "1px solid #C18B3F",
                    borderRadius: 4,
                    padding: "1px 5px",
                    verticalAlign: "middle",
                  }}
                >
                  Pilot
                </span>
              )}
            </div>
            <div style={{ fontSize: 12, color: "#5C5447", lineHeight: 1.5 }}>
              {selected.detail}
            </div>
          </div>
        </Popup>
      )}
    </Map>
  );
}

function Pin({ pilot }: { pilot?: boolean }) {
  const color = pilot ? "#C18B3F" : "#2F5A3F";
  return (
    <div
      style={{
        position: "relative",
        cursor: "pointer",
        transform: "translateY(2px)",
      }}
    >
      <svg width="26" height="38" viewBox="0 0 24 36">
        <path
          d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24c0-6.6-5.4-12-12-12z"
          fill={color}
        />
        <circle cx="12" cy="12" r="4.5" fill="#FAF8F5" />
      </svg>
      {pilot && (
        <span
          style={{
            position: "absolute",
            top: -4,
            left: -4,
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: `2px solid ${color}`,
            opacity: 0.35,
            animation: "regenarch-pulse 2s ease-out infinite",
            pointerEvents: "none",
          }}
        />
      )}
      <style jsx>{`
        @keyframes regenarch-pulse {
          0% {
            transform: scale(0.6);
            opacity: 0.55;
          }
          70% {
            transform: scale(1.6);
            opacity: 0;
          }
          100% {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
