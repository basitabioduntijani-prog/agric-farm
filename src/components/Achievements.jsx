import React from "react";

export default function Achievements() {
  const achievements = [
    "Winner of Best Organic Farm 2024",
    "Certified Sustainable Farmer",
    "Supplied crops to local markets for 10+ years",
  ];

  return (
    <section id="achievements" className="mt-10 bg-green-50 rounded-xl shadow p-6">
      <h2 className="text-2xl font-bold mb-4">Achievements</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        {achievements.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>
    </section>
  );
}
