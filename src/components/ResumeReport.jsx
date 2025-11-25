import React from "react";
import "./ResumeReport.css";

const ResumeReport = () => {
  return (
    <div className="report-page">     {/* 🆕 Add this wrapper */}
      <div className="report-container">
        <section className="report-header">
          <h1>Resume Analysis Report</h1>
          <p>
            Comprehensive insights to boost your resume's impact and ATS compatibility.
          </p>
        </section>

        <div className="score-cards">
          <div className="score-card">
            <h3>Overall Resume Score</h3>
            <h1>85</h1>
            <span>Out of 100</span>
          </div>

          <div className="score-card">
            <h3>ATS Compatibility</h3>
            <h1>92</h1>
            <span>Out of 100</span>
          </div>
        </div>

        <div className="detail-section">
          <h3>Key Strengths</h3>
          <ul>
            <li>💠 Strong leadership experience in cross-functional teams.</li>
            <li>💠 Demonstrated ability in project management and delivery.</li>
            <li>💠 Proficiency in modern web development frameworks (React, Next.js).</li>
            <li>💠 Excellent problem-solving and analytical skills.</li>
          </ul>
        </div>

        <div className="detail-section">
          <h3>Skill Gap Analysis</h3>
          <ul>
            <li>⚠️ Limited experience with cloud-native architectures (AWS Lambda, Kubernetes).</li>
            <li>⚠️ Needs to update knowledge in advanced data science libraries.</li>
            <li>⚠️ Inexperience with industry-standard project management tools.</li>
          </ul>
        </div>

        <div className="detail-section">
          <h3>Improvement Tips</h3>
          <ul>
            <li>💡 Consider AWS Solutions Architect certification.</li>
            <li>💡 Enroll in online ML courses using Python.</li>
            <li>💡 Tailor experience to job requirements using keywords.</li>
            <li>💡 Network with industry professionals for insights.</li>
          </ul>
        </div>

        <footer className="report-footer">
          <p>Made with ❤️ by ResumeLens</p>
        </footer>
      </div>
    </div>
  );
};

export default ResumeReport;
