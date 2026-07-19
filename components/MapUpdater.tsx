"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";

interface MapUpdaterProps {
  lat: number;
  lng: number;
}

export default function MapUpdater({
  lat,
  lng,
}: MapUpdaterProps) {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lng], 13, {
      animate: true,
    });
  }, [lat, lng, map]);

  return null;
}