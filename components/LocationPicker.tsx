"use client";

import { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Input, Button, Spinner } from "@heroui/react";
import { RiSearchLine } from "@remixicon/react";

// Fix generic map marker icon issue with Leaflet in React
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface LocationPickerProps {
  position: { lat: number; lng: number } | null;
  onChange: (pos: { lat: number; lng: number }) => void;
}

interface GeoResult {
  place_id: number;
  lat: string;
  lon: string;
  display_name: string;
}

// Sub-component to handle map clicks
function LocationMarker({ position, onChange }: LocationPickerProps) {
  useMapEvents({
    click(e) {
      onChange(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position} icon={icon} />
  );
}

// Sub-component to fly to the selected position when it changes from outside the map
function MapFlyTo({ position }: { position: { lat: number; lng: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 15, { animate: true });
    }
  }, [position, map]);
  return null;
}

export default function LocationPicker({ position, onChange }: LocationPickerProps) {
  // Center defaults to center of India if no position is set
  const defaultCenter = { lat: 20.5937, lng: 78.9629 };
  const [isMounted, setIsMounted] = useState(false);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResults([]);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
      const data = await res.json();
      setResults(data);
    } catch (e) {
      console.error("Search failed", e);
    } finally {
      setLoading(false);
    }
  };

  const selectResult = (r: GeoResult) => {
    const lat = parseFloat(r.lat);
    const lng = parseFloat(r.lon);
    onChange({ lat, lng });
    setResults([]);
    setQuery("");
  };

  if (!isMounted) {
    return (
      <div className="flex h-[300px] w-full items-center justify-center rounded-xl bg-default-100 text-default-400">
        Loading map...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Search Bar */}
      <div className="relative z-10">
        <div className="flex gap-2">
          <Input
            placeholder="Search for a city, locality, or address..."
            value={query}
            onValueChange={setQuery}
            variant="bordered"
            radius="lg"
            className="flex-1"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSearch();
              }
            }}
          />
          <Button
            isIconOnly
            color="primary"
            radius="lg"
            variant="solid"
            onPress={handleSearch}
            isLoading={loading}
          >
            {!loading && <RiSearchLine size={20} />}
          </Button>
        </div>

        {/* Search Results Dropdown */}
        {results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 max-h-60 overflow-y-auto rounded-xl border border-default-200 bg-white shadow-xl">
            {results.map((r) => (
              <button
                key={r.place_id}
                type="button"
                onClick={() => selectResult(r)}
                className="w-full text-left px-4 py-3 text-sm hover:bg-default-100 border-b border-default-50 last:border-0 transition-colors"
              >
                {r.display_name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Map */}
      <div className="h-[300px] w-full overflow-hidden rounded-xl border border-default-200 shadow-sm z-0">
        <MapContainer
          center={position || defaultCenter}
          zoom={position ? 15 : 4}
          scrollWheelZoom={true}
          className="h-full w-full relative z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker position={position} onChange={onChange} />
          <MapFlyTo position={position} />
        </MapContainer>
      </div>
    </div>
  );
}
