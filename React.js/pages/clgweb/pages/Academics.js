import React, { useState } from "react";

const undergradPrograms = [
  {
    title: "Bachelor of Engineering (B.E.) in Computer Science",
    description:
      "Focuses on algorithms, data structures, software engineering, and AI.",
  },
  {
    title: "Bachelor of Engineering (B.E.) in Electronics & Telecommunication",
    description:
      "Covers digital communication, signal processing, and embedded systems.",
  },
  {
    title: "Bachelor of Engineering (B.E.) in Mechanical Engineering",
    description:
      "Mechanical systems, thermodynamics, and manufacturing.",
  },
  {
    title: "Bachelor of Engineering (B.E.) in Civil Engineering",
    description:
      "Design and construction of infrastructure including buildings and bridges.",
  },
];

const postgradPrograms = [
  {
    title: "Master of Engineering (M.E.) in Computer Science",
    description:
      "Advanced topics in machine learning, cloud computing, and cybersecurity.",
  },
  {
    title: "Master of Engineering (M.E.) in VLSI Design",
    description:
      "Deep dive into chip design, verification, and fabrication processes.",
  },
  {
    title: "Master of Business Administration (MBA)",
    description:
      "Business and management studies tailored for engineering professionals.",
  },
];

const researchAreas = [
  {
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Research in deep learning, natural language processing, and robotics.",
  },
  {
    title: "Renewable Energy Systems",
    description:
      "Innovations in solar, wind, and sustainable energy technologies.",
  },
  {
    title: "Robotics and Automation",
    description:
      "Developing autonomous systems for manufacturing and daily use.",
  },
];

function Academics() {
  const [activeTab, setActiveTab] = useState("undergraduate");
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [hoveredTab, setHoveredTab] = useState(null);

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const getPrograms = () => {
    switch (activeTab) {
      case "undergraduate":
        return undergradPrograms;
      case "postgraduate":
        return postgradPrograms;
      case "research":
        return researchAreas;
      default:
        return [];
    }
  };

  const styles = {
    container: {
      maxWidth: "900px",
      margin: "0 auto",
      padding: "2rem",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#333",
      backgroundColor: "#f9f9f9",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
    },
    heading: {
      fontSize: "2rem",
      marginBottom: "1rem",
      textAlign: "center",
    },
    subheading: {
      fontSize: "1rem",
      textAlign: "center",
      marginBottom: "2rem",
      color: "#555",
    },
    tabs: {
      display: "flex",
      justifyContent: "center",
      gap: "1rem",
      marginBottom: "2rem",
      flexWrap: "wrap",
    },
    tabButton: (isActive, isHovered) => ({
      padding: "0.75rem 1.5rem",
      border: "none",
      borderRadius: "25px",
      fontSize: "1rem",
      cursor: "pointer",
      backgroundColor: isActive
        ? "#003366"
        : isHovered
        ? "#d5d5d5"
        : "#e0e0e0",
      color: isActive ? "white" : "black",
      fontWeight: isActive ? "bold" : "normal",
      boxShadow: isActive
        ? "0 4px 10px rgba(0, 119, 204, 0.3)"
        : "none",
      transition: "all 0.3s ease",
    }),
    programList: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    },
    programCard: (isExpanded, isHovered) => ({
      backgroundColor: isExpanded || isHovered ? "#f0faff" : "#fff",
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "1rem 1.25rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
      outline: "none",
      boxShadow:
        isExpanded || isHovered
          ? "0 2px 10px rgba(0, 119, 204, 0.15)"
          : "none",
    }),
    programTitle: {
      margin: 0,
      fontSize: "1.1rem",
      color: "#003366",
    },
    programDescription: {
      marginTop: "0.5rem",
      color: "#444",
    },
  };

  const renderPrograms = (programs) =>
    programs.map((program, index) => {
      const isExpanded = expandedIndex === index;
      const isHovered = hoveredIndex === index;
      return (
        <div
          key={index}
          style={styles.programCard(isExpanded, isHovered)}
          onClick={() => handleToggle(index)}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          tabIndex={0}
          role="button"
          aria-expanded={isExpanded}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              handleToggle(index);
            }
          }}
        >
          <h4 style={styles.programTitle}>{program.title}</h4>
          {isExpanded && (
            <p style={styles.programDescription}>{program.description}</p>
          )}
        </div>
      );
    });

  return (
    <section style={styles.container}>
      <h2 style={styles.heading}>Academics</h2>
      <p style={styles.subheading}>
        At D.Y.Patil College of Engineering & Technology, we offer diverse
        academic programs to prepare students for thriving careers.
      </p>

      <div style={styles.tabs}>
        {["undergraduate", "postgraduate", "research"].map((tab) => (
          <button
            key={tab}
            style={styles.tabButton(
              activeTab === tab,
              hoveredTab === tab
            )}
            onMouseEnter={() => setHoveredTab(tab)}
            onMouseLeave={() => setHoveredTab(null)}
            onClick={() => {
              setActiveTab(tab);
              setExpandedIndex(null);
            }}
          >
            {tab === "undergraduate"
              ? "Undergraduate Programs"
              : tab === "postgraduate"
              ? "Postgraduate Programs"
              : "Research & Development"}
          </button>
        ))}
      </div>

      <div style={styles.programList}>{renderPrograms(getPrograms())}</div>
    </section>
  );
}

export default Academics;
