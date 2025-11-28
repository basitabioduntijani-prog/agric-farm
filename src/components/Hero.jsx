import React from "react";
import farmerImg from "../assets/farmer.jpg";
import farmField from "../assets/farm-field.jpg";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background image */}
      <img
        src={farmField}
        alt="Farm Field"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Overlay to darken background */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-6 text-center">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to GreenFields Farm
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-2xl mb-6 max-w-2xl">
          We are dedicated to sustainable farming, providing fresh, organic produce directly from our fields to your table. Experience the taste of nature grown with care and passion.
        </p>

        {/* Farmer Image */}
        <img
          src={farmerImg}
          alt="Farmer at work"
          className="w-56 h-56 md:w-72 md:h-72 object-cover rounded-2xl shadow-xl border-4 border-white/70 mb-6"
        />

        {/* Call-to-Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4">
          <button className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-500 transition text-white font-semibold">
            Explore Our Produce
          </button>
          <button className="px-6 py-3 bg-white text-green-700 rounded-lg hover:bg-gray-100 transition font-semibold">
            Learn About Us
          </button>
        </div>

        {/* Optional Extra Info */}
        <p className="mt-6 text-sm md:text-base text-white/80 max-w-xl">
          Join our community of conscious consumers and farmers committed to eco-friendly practices. Freshness, quality, and sustainability are at the heart of everything we do.
        </p>
      </div>
    </section>
  );
}
