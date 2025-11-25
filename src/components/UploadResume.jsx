import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UploadResume.css";

const UploadResume = () => {
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (file) => {
    if (file) {
      setFileName(file.name);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileChange(file);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const handleAnalyze = () => {
    if (!fileName) return;
    console.log("Analyze clicked, navigating to report...");
    navigate("/report");
  };

  return (
    <section id="upload-section" className="upload-container">
      <h2 className="upload-title">Upload Your Resume & Get Started</h2>

      <div
        className={`upload-dropzone ${isDragging ? "drag-active" : ""}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <label htmlFor="resume-upload">
          <div className="upload-icon">⬆️</div>
          <p>{fileName ? fileName : "Click to upload or drag & drop"}</p>
        </label>

        <input
          id="resume-upload"
          type="file"
          accept=".pdf,.doc,.docx"
          hidden
          onChange={(e) => handleFileChange(e.target.files[0])}
        />
      </div>

      <button
        className="upload-btn"
        disabled={!fileName}
        onClick={handleAnalyze}
      >
        Analyze Resume
      </button>
    </section>
  );
};

export default UploadResume;
