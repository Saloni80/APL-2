import React, { useState } from "react";

export default function ExamCell() {
  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    {
      id: "timetable",
      title: "Exam Timetable",
      desc: "View up-to-date exam timetables for all departments and semesters. Downloadable for easy access anytime.",
      btn: "View Timetable",
      color: "from-blue-500 via-blue-600 to-blue-700",
      icon: <span className="text-4xl mb-2">📅</span>,
      content: (
        <ul className="text-left space-y-2 text-gray-700 mt-4">
          <li>📅 B.Tech Sem V – 10th to 20th Nov 2025</li>
          <li>📅 B.Tech Sem VII – 15th to 28th Nov 2025</li>
          <li>📅 MBA Sem III – 18th to 25th Nov 2025</li>
          <li>
            📄 <a href="#" className="text-blue-600 underline">Download PDF</a>
          </li>
        </ul>
      ),
    },
    {
      id: "notice",
      title: "Notices & Circulars",
      desc: "Stay informed with the latest exam notices, circulars, and important updates from the Examination Cell.",
      btn: "Read Notices",
      color: "from-indigo-500 via-purple-500 to-purple-600",
      icon: <span className="text-4xl mb-2">📢</span>,
      content: (
        <ul className="text-left space-y-2 text-gray-700 mt-4">
          <li>📢 Internal exam dates revised – 05/11/2025</li>
          <li>📢 Circular on Revaluation Procedure – 28/10/2025</li>
          <li>📢 Photocopy form submission deadline – 09/11/2025</li>
        </ul>
      ),
    },
    {
      id: "result",
      title: "Results",
      desc: "Check your semester results, view revaluation updates, and download official marksheets.",
      btn: "Check Results",
      color: "from-green-500 via-emerald-500 to-emerald-700",
      icon: <span className="text-4xl mb-2">🎓</span>,
      content: (
        <div className="text-left text-gray-700 mt-4 space-y-1">
          <p>🎓 B.Tech Sem V Results Released – 01/11/2025</p>
          <p>🎓 MBA Sem III Results Coming Soon...</p>
          <a href="#" className="text-green-600 underline block mt-2">
            Download Marksheet
          </a>
        </div>
      ),
    },
    {
      id: "forms",
      title: "Forms & Applications",
      desc: "Download official forms for revaluation, photocopy requests, and backlog examinations.",
      btn: "Download Forms",
      color: "from-orange-500 via-red-500 to-red-600",
      icon: <span className="text-4xl mb-2">📝</span>,
      content: (
        <ul className="text-left text-gray-700 mt-4 space-y-2">
          <li>📝 <a href="#" className="text-orange-600 underline">Revaluation Form</a></li>
          <li>📄 <a href="#" className="text-orange-600 underline">Photocopy Request Form</a></li>
          <li>📑 <a href="#" className="text-orange-600 underline">Backlog Exam Application</a></li>
        </ul>
      ),
    },
    {
      id: "team",
      title: "Exam Cell Team",
      desc: "Meet our team responsible for managing all examination operations efficiently and transparently.",
      btn: "View Team",
      color: "from-cyan-500 via-sky-500 to-sky-700",
      icon: <span className="text-4xl mb-2">👩‍🏫</span>,
      content: (
        <ul className="text-left text-gray-700 mt-4 space-y-2">
          <li>👩‍🏫 Prof. Aishwarya Phadtare – Exam Coordinator</li>
          <li>👨‍💼 Mr. Rajesh Kulkarni – Assistant Coordinator</li>
          <li>👩‍💻 Ms. Sneha Patil – Data & Record Manager</li>
        </ul>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-24">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-20">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-900 mb-4 tracking-tight">
          Examination Cell
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          The Examination Cell ensures smooth conduct of exams, timely results,
          and transparent academic processes for all students.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid gap-y-10 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
        {sections.map((sec, index) => (
          <div key={index} className="col-span-1">
            <div
              className="relative bg-white rounded-2xl shadow-md border border-gray-100 p-8 text-center group overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${sec.color} opacity-0 group-hover:opacity-10 transition duration-500`}
              ></div>
              <div className="relative z-10">
                {sec.icon}
                <h2 className="text-xl font-semibold text-blue-800 mb-3">
                  {sec.title}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {sec.desc}
                </p>

                <button
                  onClick={() =>
                    setActiveSection(activeSection === sec.id ? null : sec.id)
                  }
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-medium 
                    bg-gradient-to-r ${sec.color} transition-all duration-300 hover:shadow-lg hover:brightness-110`}
                >
                  {activeSection === sec.id ? "Hide" : sec.btn} ➜
                </button>
              </div>
            </div>

            {/* Expandable Section */}
            {activeSection === sec.id && (
              <div className="bg-white rounded-xl shadow-inner border border-blue-100 mt-4 p-6 transition-all duration-500 animate-fadeIn">
                {sec.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
