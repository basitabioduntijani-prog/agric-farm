import React from "react";
import crops from "../data/crops";

export default function FarmCrops() {
  return (
    <section id="collections" className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Crops & Seasons</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {crops.map((c) => (
          <div key={c.id} className="bg-white rounded-xl shadow overflow-hidden">
            <img src={c.img} alt={c.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{c.name}</h3>
              <p className="text-gray-600">Season: {c.season}</p>
              <p className="text-gray-600">Yield: {c.yield}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
