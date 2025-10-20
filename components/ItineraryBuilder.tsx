"use client";
import React, { useState } from "react";

const ItineraryBuilder = () => {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [interests, setInterests] = useState("");
  const [result, setResult] = useState("");
  const [cotSteps, setCotSteps] = useState<string[]>([]);

  const handleGenerate = async () => {
    setResult("");
    setCotSteps([]);

    const res = await fetch("http://localhost:5000/api/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ destination, days, interests }),
    });

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
    console.error('Failed to get response reader.');
    // You should probably set an error state for the user here
    return;
}

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      setResult((prev) => prev + chunk);

      // Extract CoT-like reasoning (optional heuristic)
      if (chunk.includes("Reasoning:")) {
        setCotSteps((prev) => [...prev, chunk.split("Reasoning:")[1]]);
      }
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-bold mb-4">Build Your Itinerary</h2>

      <div className="space-y-3 mb-4">
        <input
          placeholder="Destination"
          className="border p-2 w-full rounded"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
        <input
          placeholder="Days"
          className="border p-2 w-full rounded"
          value={days}
          onChange={(e) => setDays(e.target.value)}
        />
        <input
          placeholder="Interests (e.g. beaches, temples, food)"
          className="border p-2 w-full rounded"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
        />
      </div>

      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Generate Plan
      </button>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Generated Itinerary:</h3>
        <pre className="whitespace-pre-wrap bg-gray-50 p-3 rounded">
          {result}
        </pre>
      </div>

      <div className="mt-6 border-t pt-4">
        <h3 className="font-semibold mb-2">Chain of Thought Visualization:</h3>
        <ul className="list-disc list-inside text-sm text-gray-700">
          {cotSteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ItineraryBuilder;
