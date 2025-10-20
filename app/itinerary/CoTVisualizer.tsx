"use client";
import { motion } from "framer-motion";

export default function CoTVisualizer({ chain }: { chain: string[] }) {
  return (
    <div className="p-4 bg-gray-800 rounded-lg mt-4">
      <h3 className="text-lg font-bold mb-2 text-yellow-400">🧠 Chain of Thought</h3>
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {chain.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-700 p-2 rounded text-sm text-white"
          >
            Step {i + 1}: {step}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
