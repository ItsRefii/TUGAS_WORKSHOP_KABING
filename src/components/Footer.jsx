import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        <div>
          <h3 className="text-white text-xl font-bold mb-2">HIMTIKA</h3>
          <p>Jl. HS. Ronggowaluyo, Telukjambe Timur, Karawang - 41363</p>
          <p>6285123456789</p>
          <p>himtika.cs@unsika.ac.id</p>
        </div>
        <div>
          <h3 className="text-white text-xl font-bold mb-2">MENU</h3>
          <ul className="space-y-2">
            <li>
              <a href="#home" className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:underline">
                Skills
              </a>
            </li>
            <li>
              <a href="#project" className="hover:underline">
                Project
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:underline">
                Gallery
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-white text-xl font-bold mb-2">Newsletter</h3>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 rounded"
            />
            <button className="bg-blue-600 py-2 rounded text-white hover:bg-blue-500">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="mt-8 border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto px-4">
        <p>© 2025 Kelompok 5 WINSCP</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
              alt="LinkedIn"
              className="w-6 invert"
            />
          </a>
          <a href="#">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              alt="GitHub"
              className="w-6 invert"
            />
          </a>
          <a
            href="https://www.instagram.com/username"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://www.svgrepo.com/show/494344/instagram.svg"
              alt="Instagram"
              className="w-6 invert"
            />
          </a>
          <a
            href="https://www.youtube.com/channel/username"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://www.svgrepo.com/show/473495/youtube.svg"
              alt="YouTube"
              className="w-6 invert"
            />
          </a>
          <a
            href="https://www.tiktok.com/@username"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://www.svgrepo.com/show/473806/tiktok.svg"
              alt="TikTok"
              className="w-6 invert"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
