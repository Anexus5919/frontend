"use client";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";

const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

// Type for your incoming prop
interface Location {
  lat: number;
  lng: number;
  name: string;
}

// Props for your component
interface GlobeMapProps {
  locations: Location[];
}

// ADDED: Define the shape of the data for the Globe
interface Point {
  lat: number;
  lng: number;
  label: string;
}

const GlobeMap = ({ locations }: GlobeMapProps) => {
  // CHANGED: Provide the Point[] type to useState
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    if (locations?.length) {
      // This is line 27. It will now work.
      setPoints(
        locations.map((loc) => ({
          lat: loc.lat,
          lng: loc.lng,
          label: loc.name,
        }))
      );
    }
  }, [locations]);

  return (
    <div className="h-[500px]">
      <Globe
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        pointsData={points}
        pointAltitude={0.02}
        pointColor={() => "orange"}
      />
    </div>
  );
};

export default GlobeMap;