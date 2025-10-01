import React from "react";

const skills = [
  {
    name: "HTML",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "TailwindCSS",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "ReactJS",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-100 py-16 text-center">
      <h2 className="text-3xl font-bold mb-2">Skills</h2>
      <p className="text-gray-600 mb-8">
        Our team is built on diverse technical expertise
      </p>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Baris 1 - 3 card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {skills.slice(0, 3).map((s, i) => (
            <div
              key={i}
              className="bg-gray shadow rounded-xl p-6 flex flex-col items-center"
            >
              <img src={s.img} alt={s.name} className="w-50 mb-2" />
              <p className="font-medium">{s.name}</p>
            </div>
          ))}
        </div>

        {/* Baris 2 - 2 card di tengah */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-center mx-auto w-2/3">
          {skills.slice(3).map((s, i) => (
            <div
              key={i}
              className="bg-white shadow rounded-xl p-6 flex flex-col items-center"
            >
              <img src={s.img} alt={s.name} className="w-50 mb-2" />
              <p className="font-medium">{s.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
