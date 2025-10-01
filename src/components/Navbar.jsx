import React from "react";

export default function Navbar() {
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold">HIMTIKA</div>
        <div className="flex items-center gap-6">
          <ul className="hidden md:flex gap-6">
            <li>
              <a href="#home" className="text-gray-700 hover:text-blue-600">
                Home
              </a>
            </li>
            <li>
              <a href="#skills" className="text-gray-700 hover:text-blue-600">
                Skills
              </a>
            </li>
            <li>
              <a href="#project" className="text-gray-700 hover:text-blue-600">
                Project
              </a>
            </li>
            <li>
              <a href="#gallery" className="text-gray-700 hover:text-blue-600">
                Gallery
              </a>
            </li>
          </ul>
          <a
            href="#contact"
            className="bg-blue-600 text-white px-4 py-2 rounded-full"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
