import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">

        <ul className="footer-links">
          <li>Home</li>
          <li>Features</li>
          <li>How It Works</li>
          <li>FAQ</li>
        </ul>

        <p className="footer-right">
          © 2025 ResumeLens. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
