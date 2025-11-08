"use client";
import { useState } from "react";

export default function CarbonCalculator() {
  const [distance, setDistance] = useState("");
  const [result, setResult] = useState<number | null>(null);

  function calculateCO2() {
    const km = parseFloat(distance);
    if (isNaN(km)) return;
    const co2 = km * 0.12; // 0.12 kg CO₂ per km (avg car emission)
    setResult(co2);
  }

  return (
    <main className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        🌍 Carbon Footprint Calculator
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow w-full max-w-sm text-center">
        <p className="mb-4 text-gray-700">Enter travel distance (in km):</p>
        <input
          type="number"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          placeholder="e.g. 120"
          className="border rounded-lg w-full p-2 mb-4 focus:outline-green-700"
        />
        <button
          onClick={calculateCO2}
          className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
        >
          Calculate
        </button>

        {result !== null && (
          <p className="mt-4 text-green-800 font-semibold">
            Estimated CO₂ Emission: {result.toFixed(2)} kg
          </p>
        )}
      </div>
    </main>
  );
}