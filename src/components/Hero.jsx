import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/fotokelompok.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-2">KELOMPOK 3</h1>
        <p className="uppercase tracking-wider mb-2">WINSCP</p>
        <p className="max-w-xl mx-auto mb-6">
          "Solidaritas, tanpa batas, tetap kompak, sampai tuntas PAHAM!!!!"
        </p>
        <button className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500">
          Get Started
        </button>
      </div>
    </section>
  );
}
