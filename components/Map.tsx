"use client";

import MapUpdater from "./MapUpdater";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";

import "leaflet/dist/leaflet.css";

// delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapProps {
  lat: number;
  lng: number;
}

export default function Map({ lat, lng }: MapProps) {
  return (
    <div className="h-[600px] w-full">
        <MapContainer
  center={[lat, lng]}
  zoom={13}
  scrollWheelZoom={false}
  className="h-full w-full"
>
  <TileLayer
    attribution="&copy; OpenStreetMap contributors"
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />

  <MapUpdater lat={lat} lng={lng} />

  <Marker position={[lat, lng]}>
    <Popup>Current Location</Popup>
  </Marker>
</MapContainer>

    </div>
  );
}