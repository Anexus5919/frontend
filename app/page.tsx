import ItineraryBuilder from "./itinerary/ItineraryBuilder";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-4">AI Travel Guide 🌍</h1>
      <p className="text-gray-400 mb-10">
        Personalized travel planner powered by Ollama + Chain of Thought + Globe Visualization
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ItineraryBuilder />
        </div>
      </div>
    </main>
  );
}
