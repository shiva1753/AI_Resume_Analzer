import React from "react";
import "./FeaturesSection.css";

const FeaturesSection = () => {
  const features = [
    {
      title: "AI Resume Scoring",
      desc: "Get an instant ATS compatibility score to understand your resume's strength.",
      icon: "🔍",
    },
    {
      title: "ATS Compatibility Check",
      desc: "Ensure your resume passes applicant tracking systems with detailed feedback.",
      icon: "📄",
    },
    {
      title: "Skill Gap Insights",
      desc: "Identify missing skills relevant to your target roles and get suggestions.",
      icon: "💡",
    },
    {
      title: "Personalized Improvement Tips",
      desc: "Receive actionable advice to enhance content, formatting, and keywords.",
      icon: "💬",
    },
  ];

  return (
    <section className="features-section">
      <h2>Unlock Your Resume's Full Potential</h2>

      <div className="features-grid">
        {features.map((item, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
