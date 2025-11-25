import React from "react";
import "./WhyChooseResumeLens.css";

const WhyChooseResumeLens = () => {
  return (
    <section className="why-container">
      <div className="why-content">
        <div className="why-image">
          <img
            src="/team_meet.avif"
            alt="Team collaboration"
          />
        </div>

        <div className="why-text">
          <h2>
            Why Choose <br></br><span>ResumeLens?</span>
          </h2>

          <ul className="why-list">
            <li>Receive immediate and unbiased feedback on your resume.</li>
            <li>Increase your chances of passing ATS and landing interviews.</li>
            <li>Discover personalized suggestions to strengthen your application.</li>
            <li>Save time and effort with AI-powered resume optimization.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseResumeLens;
