import React, { useState } from "react";
import { Briefcase, Users, BarChart3 } from "lucide-react"; // icons

export default function Placement() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-16">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Placement Cell
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Empowering students with opportunities for a successful career ahead.
          Our Placement Cell bridges academia and industry through expert
          training, internships, and top-tier recruitment drives.
        </p>

        {/* Tabs */}
        <div className="flex justify-center flex-wrap gap-3 mb-10">
          <button
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeTab === "overview"
                ? "bg-blue-900 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-blue-100"
            }`}
            onClick={() => setActiveTab("overview")}
          >
            <Briefcase size={18} />
            Overview
          </button>
          <button
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeTab === "recruiters"
                ? "bg-blue-900 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-blue-100"
            }`}
            onClick={() => setActiveTab("recruiters")}
          >
            <Users size={18} />
            Top Recruiters
          </button>
          <button
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeTab === "stats"
                ? "bg-blue-900 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-blue-100"
            }`}
            onClick={() => setActiveTab("stats")}
          >
            <BarChart3 size={18} />
            Placement Stats
          </button>
        </div>

        {/* Content Cards */}
        <div className="transition-all duration-500">
          {/* 🔹 Enhanced Overview Section */}
          {activeTab === "overview" && (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-left animate-fade-in">
              <h2 className="text-2xl font-semibold text-blue-900 mb-4">
                Placement Overview
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The Training and Placement Cell (TPC) at D.Y. Patil College of
                Engineering & Technology, Kolhapur, plays a pivotal role in
                shaping students into industry-ready professionals. It focuses
                on bridging the gap between academic learning and practical
                employability skills.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our placement process is structured, transparent, and efficient.
                From **pre-placement training programs** to **campus
                recruitment drives**, the cell ensures that every student gets
                an equal platform to showcase their talent. Dedicated soft
                skills sessions, aptitude practice, group discussions, and mock
                technical interviews help students excel in real recruitment
                scenarios.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Every year, **top-tier companies** like TCS, Infosys, Wipro,
                Capgemini, and Tech Mahindra visit the campus to recruit our
                talented graduates. With strong industry connections and a
                proven record of consistent placements, the cell strives to
                achieve its goal — <span className="font-semibold text-blue-800">
                  100% student employability.
                </span>
              </p>

              {/* Extra visual highlight */}
              <div className="mt-8 flex justify-center">
                <img
                  src="https://img.freepik.com/free-vector/business-team-office_23-2148073168.jpg"
                  alt="Placement Process"
                  className="rounded-2xl shadow-md w-full max-w-md hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          )}

          {/* Top Recruiters */}
          {activeTab === "recruiters" && (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-left animate-fade-in">
              <h2 className="text-2xl font-semibold text-blue-900 mb-4">
                Our Top Recruiters
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-gray-800">
                {[
                  "Infosys",
                  "TCS",
                  "Capgemini",
                  "Tech Mahindra",
                  "Wipro",
                  "Cognizant",
                  "IBM",
                  "Persistent",
                ].map((company, index) => (
                  <div
                    key={index}
                    className="bg-blue-50 text-center py-3 rounded-xl font-medium hover:bg-blue-100 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    {company}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Placement Stats */}
          {activeTab === "stats" && (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-left animate-fade-in">
              <h2 className="text-2xl font-semibold text-blue-900 mb-4">
                Placement Highlights (2024–25)
              </h2>
              <ul className="list-disc ml-6 text-gray-700 space-y-2">
                <li>💼 Highest Package: ₹14 LPA (Software Engineer)</li>
                <li>📊 Average Package: ₹5.6 LPA</li>
                <li>🏢 Companies Visited: 120+</li>
                <li>🎯 Overall Placement Rate: 92%</li>
              </ul>

              <div className="mt-8">
                <img
                  src="https://img.freepik.com/free-vector/business-graph-presentation-concept-illustration_114360-8769.jpg"
                  alt="Placement Stats"
                  className="rounded-2xl shadow-md mx-auto w-full max-w-md"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.6s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
