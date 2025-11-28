import React from "react";

export default function Header() {
  return (
    <header className="bg-green-700 text-white py-4 shadow">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <h1 className="font-bold text-xl">Abu Hassim Farm</h1>
        <nav className="space-x-4">
          <a href="#collections" className="hover:underline">Crops</a>
          <a href="#achievements" className="hover:underline">Achievements</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </div>
    </header>
  );
}
