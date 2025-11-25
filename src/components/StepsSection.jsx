import React from "react";
import "./StepsSection.css";

const StepsSection = () => {
  const steps = [
    {
      num: "1",
      icon: "📤",
      title: "Upload Your Resume",
      desc: "Securely upload your resume in PDF or DOCX format.",
    },
    {
      num: "2",
      icon: "🧠",
      title: "AI Analysis",
      desc: "Our advanced AI instantly scans and evaluates your document.",
    },
    {
      num: "3",
      icon: "🚀",
      title: "Get Insights & Improve",
      desc: "Receive detailed reports, scores, and personalized tips for optimization.",
    },
  ];

  return (
    <section className="steps-section">
      <h2>Simple Steps to a Better Resume</h2>

      <div className="steps-container">
        {steps.map((step, index) => (
          <div className="step-card" key={index}>
            <div className="step-number">{step.num}</div>

            <div className="icon-wrapper">
              <span className="step-icon">{step.icon}</span>
            </div>

            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="line-divider1"></div>
      <div className="line-divider2"></div>
    </section>
  );
};

export default StepsSection;
