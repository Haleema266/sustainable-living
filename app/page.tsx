"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [co2Saved, setCo2Saved] = useState(0);

  // Simple counter animation
  useEffect(() => {
    let counter = 0;
    const target = 12500; // total kg CO2 saved (example)
    const interval = setInterval(() => {
      counter += 50;
      setCo2Saved(counter);
      if (counter >= target) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-green-50 px-6 text-center">
      {/* Hero Section */}
      <section className="max-w-3xl">
        <h1 className="text-4xl font-bold text-green-800 mb-4">
          Shop Sustainably. Live Responsibly.
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Together, we’ve saved <span className="font-semibold text-green-700">{co2Saved.toLocaleString()}</span> kg of CO₂ through eco-friendly purchases!
        </p>

        {/* Featured Product */}
        <div className="bg-white shadow-md rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-semibold text-green-800 mb-3">🌿 Featured Eco Product</h2>
          <img
            src="https://images.unsplash.com/photo-1581578017423-3e9f06f79aa8"
            alt="Reusable Bamboo Cup"
            className="rounded-lg mx-auto mb-3 w-64 h-64 object-cover"
          />
          <p className="text-gray-700 mb-3">Reusable Bamboo Coffee Cup — reduce plastic waste with style!</p>
          <button className="bg-green-700 text-white px-6 py-3 rounded-xl hover:bg-green-800 transition">
            Shop Now
          </button>
        </div>

        <button className="bg-green-700 text-white px-6 py-3 rounded-xl hover:bg-green-800 transition">
          Explore More Eco Products
        </button>
      </section>
    </main>
  );
}