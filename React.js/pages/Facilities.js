import React from "react";

export default function Facilities() {
  const facilities = [
    {
      icon: <span className="text-5xl mb-4">📚</span>,
      title: "Central Library",
      desc: "A modern library with digital access, e-journals, and a vast collection of academic resources for research and learning.",
    },
    {
      icon: <span className="text-5xl mb-4">🏢</span>,
      title: "Smart Classrooms",
      desc: "Technology-enabled classrooms designed for interactive teaching, equipped with projectors, audio systems, and e-learning tools.",
    },
    {
      icon: <span className="text-5xl mb-4">⚗️</span>,
      title: "Research Laboratories",
      desc: "Well-equipped labs that encourage experimentation, innovation, and real-world technical problem-solving.",
    },
    {
      icon: <span className="text-5xl mb-4">🏥</span>,
      title: "Health Center",
      desc: "A dedicated medical facility with trained professionals ensuring student health and wellness on campus.",
    },
    {
      icon: <span className="text-5xl mb-4">🍽️</span>,
      title: "Cafeteria & Canteen",
      desc: "Spacious and hygienic canteen offering nutritious meals and beverages in a comfortable, student-friendly environment.",
    },
    {
      icon: <span className="text-5xl mb-4">📶</span>,
      title: "Wi-Fi Campus",
      desc: "Campus-wide high-speed internet access, ensuring seamless connectivity for research and learning.",
    },
    {
      icon: <span className="text-5xl mb-4">🚌</span>,
      title: "Transport Facility",
      desc: "Safe and convenient bus service covering major city routes for students and faculty members.",
    },
    {
      icon: <span className="text-5xl mb-4">🛡️</span>,
      title: "Security & Safety",
      desc: "24×7 CCTV surveillance and trained security personnel to ensure a safe and secure learning environment.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-20">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold text-blue-900 mb-3">
          Campus Facilities
        </h1>
        <div className="h-1 w-24 bg-blue-600 mx-auto rounded-full mb-6"></div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          Our institution provides world-class facilities to enhance academic
          excellence, comfort, and overall student experience.
        </p>
      </div>

      {/* Facilities Grid */}
      <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {facilities.map((facility, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-2xl p-8 shadow-md border border-blue-100 
                       hover:-translate-y-3 hover:shadow-2xl transition-all duration-500 text-center 
                       overflow-hidden"
          >
            {/* Gradient Background Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-400 
                            opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl"></div>

            {/* Border Glow Effect */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-300 
                            group-hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] rounded-2xl 
                            transition-all duration-500"></div>

            {/* Content */}
            <div className="relative z-10">
              <div className="flex justify-center">{facility.icon}</div>
              <h2 className="text-xl font-semibold text-blue-800 mb-3 group-hover:text-white transition-all duration-500">
                {facility.title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed group-hover:text-blue-50 transition-all duration-500">
                {facility.desc}
              </p>

              {/* Underline Animation */}
              <div className="mt-5 h-1 w-0 group-hover:w-20 mx-auto bg-white rounded-full transition-all duration-500"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
