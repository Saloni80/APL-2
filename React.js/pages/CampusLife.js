import React from "react";
import { BookOpen, Users, Music, Dumbbell, Coffee, Heart } from "lucide-react";

export default function CampusLife() {
  const campusSections = [
    {
      icon: <Users size={44} className="text-blue-700 mb-4 group-hover:scale-110 transition-transform duration-300" />,
      title: "Student Clubs",
      desc: "Join a variety of student-led clubs — from technical and cultural to social and entrepreneurial groups that nurture talent and teamwork.",
    },
    {
      icon: <Dumbbell size={44} className="text-blue-700 mb-4 group-hover:scale-110 transition-transform duration-300" />,
      title: "Sports & Fitness",
      desc: "Participate in indoor and outdoor sports with world-class facilities for football, cricket, badminton, and gym training.",
    },
    {
      icon: <Music size={44} className="text-blue-700 mb-4 group-hover:scale-110 transition-transform duration-300" />,
      title: "Cultural Events",
      desc: "Celebrate diversity through annual cultural fests, music nights, and traditional days filled with color, creativity, and joy.",
    },
    {
      icon: <BookOpen size={44} className="text-blue-700 mb-4 group-hover:scale-110 transition-transform duration-300" />,
      title: "Library & Learning",
      desc: "Explore a vast digital and physical library that supports research, learning, and innovation across all departments.",
    },
    {
      icon: <Coffee size={44} className="text-blue-700 mb-4 group-hover:scale-110 transition-transform duration-300" />,
      title: "Cafeteria & Hangouts",
      desc: "Relax and unwind at our cozy campus cafés, where students gather to collaborate, enjoy meals, and make memories.",
    },
    {
      icon: <Heart size={44} className="text-blue-700 mb-4 group-hover:scale-110 transition-transform duration-300" />,
      title: "Wellness & Community",
      desc: "Our wellness programs and community initiatives ensure a healthy, balanced, and supportive student lifestyle.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 py-20">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold text-blue-900 mb-3">Campus Life</h1>
        <div className="h-1 w-24 bg-blue-600 mx-auto rounded-full mb-6"></div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          Experience a vibrant campus that blends academics, activities, and
          adventure — fostering learning, creativity, and lifelong friendships.
        </p>
      </div>

      {/* Cards Section */}
      <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {campusSections.map((item, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-2xl border border-blue-100 p-8 shadow-md 
                       hover:shadow-2xl transition-all duration-500 text-center 
                       hover:-translate-y-2 overflow-hidden"
          >
            {/* Blue gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100/60 via-white to-blue-50 
                            opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl"></div>

            {/* Soft blue border & glow */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-300 
                            group-hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] rounded-2xl 
                            transition-all duration-500"></div>

            {/* Card Content */}
            <div className="relative z-10">
              <div className="flex justify-center">{item.icon}</div>
              <h2 className="text-xl font-semibold text-blue-800 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                {item.title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

              {/* Blue Line Under Title */}
              <div className="mt-5 h-1 w-0 group-hover:w-20 mx-auto bg-blue-600 rounded-full transition-all duration-500"></div>
            </div>
          </div>
        ))}
      </div>

      
    </div>
  );
}
