import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FarmCrops from "./components/FarmCrops";
import Achievements from "./components/Achievements";
import ContactCard from "./components/ContactCard";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-green-50 text-gray-800 flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
        <Hero />
        <FarmCrops />
        <Achievements />
        <ContactCard />
      </main>
      <Footer />
    </div>
  );
}
