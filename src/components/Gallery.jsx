import React from "react";

const images = [
  "fotokelompok2.jpg",
  "fotokelompok2.jpg",
  "fotokelompok2.jpg",
  "fotokelompok2.jpg",
  "fotokelompok2.jpg", // ini yang mau dibuat 16:9 & span 2 kolom
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 text-center">
      <h2 className="text-3xl font-bold mb-2">Gallery</h2>
      <p className="text-gray-600 mb-8">A snapshot of our journey</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {images.map((n, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl shadow overflow-hidden ${
              i === 4 ? "md:col-span-2" : ""
            }`}
          >
            <div
              className={`w-full ${i === 4 ? "aspect-[16/9]" : "aspect-[3/4]"}`}
            >
              <img
                src={`/${n}`}
                alt={`Foto ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="py-2 text-sm">Foto {i + 1}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
