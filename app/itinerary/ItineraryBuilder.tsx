"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import CoTVisualizer from "./CoTVisualizer";
import GlobeVisualizer from "./GlobeVisualizer";

export default function ItineraryBuilder() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("3");
  const [interests, setInterests] = useState("");
  const [response, setResponse] = useState("");
  const [chainOfThought, setChainOfThought] = useState<string[]>([]);
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setResponse("");
    setChainOfThought([]);
    setLoading(true);

    const eventSource = new EventSource(
      `http://localhost:5000/api/generate?destination=${destination}&days=${days}&interests=${interests}`
    );

    eventSource.onmessage = (event) => {
      if (event.data === "[DONE]") {
        eventSource.close();
        setLoading(false);
      } else {
        try {
          const parsed = JSON.parse(event.data);
          if (parsed.type === "cot") {
            setChainOfThought((prev) => [...prev, parsed.message]);
          } else if (parsed.type === "final") {
            setResponse((prev) => prev + parsed.message);
            if (parsed.locations) setLocations(parsed.locations);
          }
        } catch {
          setResponse((prev) => prev + event.data);
        }
      }
    };
  };

  return (
    <div className="p-6 bg-gray-900 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-white">🧭 AI Itinerary Builder</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 rounded-md text-black"
          placeholder="Enter destination (e.g., Paris)"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
        <input
          className="w-full p-2 rounded-md text-black"
          placeholder="Number of days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
        />
        <input
          className="w-full p-2 rounded-md text-black"
          placeholder="Your interests (e.g., food, history, beaches)"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white"
        >
          Generate Itinerary
        </button>
      </form>

      {loading && (
        <p className="text-gray-300 mt-4 animate-pulse">Generating itinerary with AI...</p>
      )}

      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">AI Output:</h3>
        <pre className="bg-gray-800 p-3 rounded-md text-sm text-green-400 whitespace-pre-wrap">
          {response}
        </pre>
      </div>

      <div className="mt-6">
        <CoTVisualizer chain={chainOfThought} />
      </div>

      <div className="mt-8">
        <GlobeVisualizer locations={locations} />
      </div>
    </div>
  );
}
