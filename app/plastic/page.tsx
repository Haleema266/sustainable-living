"use client";
import { useState } from "react";

export default function PlasticTracker() {
  const [input, setInput] = useState("");
  const [total, setTotal] = useState(0);

  function addPlastic() {
    const saved = parseFloat(input);
    if (isNaN(saved)) return;
    setTotal(total + saved);
    setInput("");
  }

  return (
    <main className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        ♻ Plastic Waste Tracker
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow w-full max-w-sm text-center">
        <p className="mb-4 text-gray-700">
          Enter amount of plastic saved (in grams):
        </p>
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. 250"
          className="border rounded-lg w-full p-2 mb-4 focus:outline-green-700"
        />
        <button
          onClick={addPlastic}
          className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
        >
          Add
        </button>

        <p className="mt-4 text-green-800 font-semibold text-lg">
          Total Plastic Saved: {total.toFixed(2)} g
        </p>
      </div>
    </main>
  );
}