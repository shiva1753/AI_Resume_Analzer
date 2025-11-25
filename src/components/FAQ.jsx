import React, { useState } from "react";
import "./FAQ.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [question, setQuestion] = useState("");

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleSubmit = () => {
    if (question.trim() === "") return;

    alert("Thank you for your question! We will get back to you soon.");
    setQuestion("");
  };

  const data = [
    {
      question: "What is ATS compatibility?",
      answer:
        "ATS (Applicant Tracking System) compatibility refers to how easily an automated system can read and parse your resume. ResumeLens helps ensure your resume is optimized for these systems.",
    },
    {
      question: "Is my data secure?",
      answer: "Yes, your data is completely secure and encrypted.",
    },
    {
      question: "What file formats are supported?",
      answer: "We support PDF, DOC, and DOCX formats.",
    },
    {
      question: "How accurate are the analysis results?",
      answer:
        "Our AI-powered scoring provides highly accurate, real-time evaluation based on industry standards.",
    },
  ];

  return (
    <div className="faq-container">
      <h1 className="faq-title">Frequently Asked Questions</h1>

      <div className="faq-box">
        {data.map((item, index) => (
          <div key={index} className="faq-item">
            <div className="faq-question" onClick={() => toggle(index)}>
              {item.question}
              <span className="faq-icon">{openIndex === index ? "▲" : "▼"}</span>
            </div>

            {openIndex === index && (
              <div className="faq-answer">{item.answer}</div>
            )}
          </div>
        ))}
      </div>

      {/* Ask Question Section */}
      <div className="ask-question-container">
        <h3>Didn't find your question?</h3>
        <textarea
          className="ask-input"
          placeholder="Ask your question here..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        ></textarea>
        <button className="ask-btn" onClick={handleSubmit}>
          Submit Question
        </button>
      </div>
    </div>
  );
};

export default FAQ;
