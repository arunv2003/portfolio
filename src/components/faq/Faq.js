import React, { useContext, useState } from "react";
import { Fade } from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import "./Faq.scss";

const FAQ_ITEMS = [
  {
    question: "Who is Arun Kumar Verma?",
    answer:
      "Arun Kumar Verma is a Full Stack Developer and Backend-focused MERN Stack Developer based in New Delhi, India, specializing in building scalable web applications, REST APIs, and multi-tenant business management systems."
  },
  {
    question: "What does Arun Kumar Verma specialize in?",
    answer:
      "He specializes in MERN Stack development, Node.js backend architecture, React.js, Next.js, Express.js, NestJS, TypeScript, MongoDB, PostgreSQL, MySQL, authentication and authorization (JWT, OAuth 2.0, RBAC), and SaaS business platforms."
  },
  {
    question: "Is Arun Kumar Verma a MERN Stack Developer?",
    answer:
      "Yes. Arun Kumar Verma builds end-to-end production applications using MongoDB, Express.js, React.js, and Node.js, alongside Next.js and TypeScript."
  },
  {
    question: "What backend technologies does Arun Kumar Verma use?",
    answer:
      "His backend stack includes Node.js, Express.js, NestJS, REST APIs, Socket.IO, MongoDB, PostgreSQL, MySQL, Drizzle ORM, Redis, JWT, OAuth 2.0, Razorpay, and Linux VPS deployments with Nginx and PM2."
  },
  {
    question: "Which projects has Arun Kumar Verma developed?",
    answer:
      "Verified live projects in his portfolio include AS IT Solutions LMS (SaaS), Satya Collection Workforce Portal, LIT Connect College ERP, Chacha Vatiza Hotel Management, Nutflix, Green Garden Society Management, Krishna Shop, and VinWorld Docket Management."
  },
  {
    question: "Does Arun Kumar Verma work with Next.js?",
    answer:
      "Yes. He uses Next.js for production web applications including Chacha Vatiza Hotel Management and Green Garden Society Management."
  },
  {
    question: "What experience does Arun Kumar Verma have with Node.js?",
    answer:
      "He works as a Full Stack Developer at Namami Infotech India Pvt. Ltd. (July 2025 – Present) and previously worked at Gahmar Admark Solutions Pvt. Ltd. (April 2024 – June 2025), engineering Node.js REST services, database schemas, and role-based access systems."
  },
  {
    question: "Where can I see Arun Kumar Verma's GitHub projects?",
    answer:
      "His public repositories and developer profile are available at https://github.com/arunv2003."
  },
  {
    question: "How can I contact Arun Kumar Verma?",
    answer:
      "You can email him at arunv2074@gmail.com, connect on LinkedIn, or send a message using the Contact section below."
  },
  {
    question: "Is Arun Kumar Verma available for developer opportunities?",
    answer:
      "Yes, Arun Kumar Verma is open to full-time Full Stack / Backend Developer roles and freelance opportunities."
  }
];

export default function Faq() {
  const { isDark } = useContext(StyleContext);
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = idx => {
    setOpenIndex(prev => (prev === idx ? -1 : idx));
  };

  return (
    <section
      className={`faq-section ${isDark ? "dark-faq" : "light-faq"}`}
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div className="faq-container">
        <Fade bottom duration={800} distance="20px">
          <div className="section-header">
            <h2 id="faq-heading" className="section-title">
              Frequently Asked Questions
            </h2>
            <p className="section-subtitle">
              Verified overview of my technical stack, backend architecture, and project work.
            </p>
          </div>
        </Fade>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className={`faq-item ${isOpen ? "open" : ""}`} key={item.question}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <i className={`fas ${isOpen ? "fa-minus" : "fa-plus"}`} aria-hidden="true"></i>
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
