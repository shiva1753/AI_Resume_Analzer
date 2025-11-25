import React from "react";
import "./homepage.css";

const HomePage = () => {
  return (
    <div className="container">
      <header className="navbar">
        <div className="logo">
          <img src="/logo.png" alt="Logo" className="logo-icon" />
          ResumeLens
        </div>
        <nav>
          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>How It Works</li>
            <li>FAQ</li>
          </ul>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-text">
          <h1>
            Analyze Your Resume <br /> With AI
          </h1>
          <p>
            Get ATS score, improvement suggestions, and skill analysis instantly to
            boost your job applications.
          </p>

          <button
            className="primary-btn"
            onClick={() => {
            const section = document.getElementById("upload-section");
            section?.scrollIntoView({ behavior: "smooth",
            block: "center",
            inline: "nearest",
          });
             }}
          >
           Start Analyzing
          </button>

          
        </div>

        <div className="hero-image">
          <img
            src="/Ai_brain.jpg"
            alt="AI Brain"
          />
        </div>
      </section>

      <div
        className="scroll-indicator"
        onClick={() => {
          let scrollInterval;

          const stopScrolling = () => {
            clearInterval(scrollInterval);
            window.removeEventListener("wheel", stopScrolling);
            window.removeEventListener("touchmove", stopScrolling);
            window.removeEventListener("keydown", stopScrolling);
          };

          scrollInterval = setInterval(() => {
            window.scrollBy(0, 2); // scrolling amount per step
            const section = document.getElementById("upload-section");
            const rect = section.getBoundingClientRect();

            // stop automatically when near target
            if (rect.top <= 60) {
              stopScrolling();
              section.scrollIntoView({ behavior: "smooth" });
            }
          }, 10);

          // stop on manual interaction
          window.addEventListener("wheel", stopScrolling);
          window.addEventListener("touchmove", stopScrolling);
          window.addEventListener("keydown", stopScrolling);
        }}
      >
        <hr className="scroll-line" />
        <span className="arrow">▼</span>
        <hr className="scroll-line" />
      </div>

    </div>
  );
};

export default HomePage;
