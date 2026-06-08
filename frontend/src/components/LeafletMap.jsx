import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search } from 'lucide-react';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

function SearchControl({ onSearchResult, initialQuery = '' }) {
  const map = useMap();
  const [query, setQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const doSearch = async () => {
    const q = (query || '').trim();
    if (!q) return;
    setLoading(true);
    setError(null);
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
      const res = await fetch(url, { headers: { 'Accept-Language': 'fr' } });
      const json = await res.json();
      if (json && json.length > 0) {
        const item = json[0];
        const lat = parseFloat(item.lat);
        const lon = parseFloat(item.lon);
        if (!isNaN(lat) && !isNaN(lon)) {
          // move map smoothly
          try {
            map.setView([lat, lon], map.getZoom() || 15, { animate: true, duration: 1.2 });
          } catch (e) {
            map.setView([lat, lon], map.getZoom() || 15);
          }
          if (onSearchResult) onSearchResult({ lat, lng: lon, display_name: item.display_name });
        } else {
          setError('Coordonnées invalides');
        }
      } else {
        setError('Aucun résultat trouvé');
      }
    } catch (e) {
      setError('Erreur de recherche');
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e) => {
    if (e.key === 'Enter') doSearch();
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-full max-w-xl z-50 pointer-events-auto">
      <div className="flex items-center gap-2 bg-[#0b0e14]/80 border border-white/10 rounded-xl p-2 shadow-lg backdrop-blur-sm">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKey}
          className="flex-1 bg-transparent outline-none text-sm text-white px-3 py-2 placeholder:text-slate-400"
          placeholder="Rechercher une adresse, une ville..."
        />
        <button
          onClick={doSearch}
          className="px-3 py-2 rounded-md bg-gradient-to-r from-[#38bdf8] to-[#22d3ee] text-[#06121a] font-bold text-sm"
          aria-label="Rechercher"
        >
          {loading ? '...' : <Search size={16} />}
        </button>
      </div>
      {error && <div className="mt-2 text-xs text-rose-400 text-center">{error}</div>}
    </div>
  );
}

function MapClickHandler({ interactive, onLocationSelect }) {
  useMapEvents({
    click(e) {
      if (interactive && onLocationSelect) {
        onLocationSelect({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    },
  });
  return null;
}

function LeafletMap({ height = "100%", interactive = true, center = [33.5731, -7.5898], zoom = 13, onLocationSelect, selectedLocation }) {
  const validCenter = center && center[0] && center[1] ? center : [33.5731, -7.5898];
  const markerPosition = selectedLocation && selectedLocation.lat && selectedLocation.lng ? [selectedLocation.lat, selectedLocation.lng] : null;

  return (
    <div style={{ height: height, width: '100%' }} className="relative z-10">
      <MapContainer center={validCenter} zoom={zoom} scrollWheelZoom={interactive} dragging={interactive} doubleClickZoom={interactive} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <SearchControl onSearchResult={(coords) => onLocationSelect && onLocationSelect(coords)} />
        <ChangeView center={validCenter} zoom={zoom} />
        <MapClickHandler interactive={interactive} onLocationSelect={onLocationSelect} />
        {markerPosition && <Marker position={markerPosition} />}
      </MapContainer>
      <div className="absolute inset-0 pointer-events-none border border-white/5 shadow-[inset_0_0_20px_rgba(0,0,0,0.6)]"></div>
    </div>
  );
}

export default LeafletMap;