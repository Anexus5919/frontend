"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { GlobeMethods } from "react-globe.gl"; // Import types for the ref

const Globe = dynamic(() => import("react-globe.gl").then((mod) => mod.default), {
  ssr: false,
});

// Define a type for your locations
interface Location {
  lat: number;
  lng: number;
  [key: string]: any; // Allow other properties
}

export default function GlobeVisualizer({ locations }: { locations: Location[] }) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);

  useEffect(() => {
    // You can use the ref to call imperative methods
    if (globeRef.current) {
      globeRef.current.pointOfView({ lat: 20, lng: 0, altitude: 2 });
    }
  }, []); // Run once when the component mounts

  // Render the Globe component and pass data as props
  return (
    <div style={{ width: "100%", height: "500px" }}>
      <Globe
        ref={globeRef}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        backgroundColor="rgba(0,0,0,0)"
        
        // Pass the locations directly as the pointsData prop
        pointsData={locations}
        
        // Add other point configurations as props
        pointAltitude={0.02}
        pointColor={() => 'orange'}
      />
    </div>
  );
}