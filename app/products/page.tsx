"use client";
import { useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  ecoScore: number;
  image: string;
};

export default function ProductsPage() {
  const [filter, setFilter] = useState("All");

  const products: Product[] = [
    { id: 1, name: "Bamboo Toothbrush", category: "Zero Waste", price: 12.99, ecoScore: 95, image: "https://images.unsplash.com/photo-1598966736796-48c1af6b32b8" },
    { id: 2, name: "Organic Cotton Tote", category: "Organic", price: 24.99, ecoScore: 90, image: "https://images.unsplash.com/photo-1620803364852-6c6f75ee68b9" },
    { id: 3, name: "Upcycled Glass Vase", category: "Upcycled", price: 35.5, ecoScore: 92, image: "https://images.unsplash.com/photo-1602526216439-6d4b9a678b1c" },
    { id: 4, name: "Vegan Leather Wallet", category: "Vegan", price: 42.0, ecoScore: 85, image: "https://images.unsplash.com/photo-1623841279792-31ee618d35aa" },
    { id: 5, name: "Solar Charger", category: "Renewable", price: 89.99, ecoScore: 96, image: "https://images.unsplash.com/photo-1606761568499-6c1c0d35a05d" },
    { id: 6, name: "Compost Bin", category: "Compostable", price: 29.99, ecoScore: 91, image: "https://images.unsplash.com/photo-1609933769499-cd16f2d4b2f3" },
    { id: 7, name: "Hemp Clothing Set", category: "Organic", price: 67.99, ecoScore: 87, image: "https://images.unsplash.com/photo-1618354691371-95594b1a8c7c" },
    { id: 8, name: "Reusable Coffee Cup", category: "Upcycled", price: 18.5, ecoScore: 93, image: "https://images.unsplash.com/photo-1581578017423-3e9f06f79aa8" },
  ];

  const categories = ["All", "Zero Waste", "Organic", "Upcycled", "Vegan", "Renewable", "Compostable"];

  const filtered = filter === "All" ? products : products.filter(p => p.category === filter);

  return (
    <main className="min-h-screen bg-green-50 p-8">
      <h1 className="text-4xl font-bold text-center text-green-800 mb-6">🌿 Sustainable Marketplace</h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-full border ${
              filter === c ? "bg-green-700 text-white" : "bg-white text-green-700 border-green-700"
            } transition`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow p-4 flex flex-col items-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-40 h-40 object-cover rounded-lg mb-3"
            />
            <h2 className="text-lg font-semibold text-green-800">{product.name}</h2>
            <p className="text-sm text-gray-600 mb-1">{product.category}</p>
            <p className="text-sm font-semibold text-green-700 mb-2">
              ${product.price.toFixed(2)}
            </p>
            <span className="text-xs text-gray-500 mb-2">
              Eco Score: {product.ecoScore}
            </span>
            <button className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}