import React, { useContext, useState, useEffect } from "react";
import { Fade } from "react-reveal";
import "./Greeting.scss";
import { greeting, socialMediaLinks } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

// Dynamic Typewriter Roles
const roles = [
  greeting.role, // "Full Stack Developer"
  "MERN & Next.js Engineer",
  "Backend & REST API Architect",
  "Database & System Designer"
];

export default function Greeting() {
  const { isDark } = useContext(StyleContext);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const speed = isDeleting ? 35 : 75;
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  if (!greeting.displayGreeting) {
    return null;
  }

  return (
    <div className={`greet-main ${isDark ? "dark-theme" : "light-theme"}`} id="greeting">
      <div className="greeting-container">
        <Fade bottom duration={800} distance="30px">
          <div className="greeting-content">
            <h1 className="greeting-title">
              Hi, I'm <span className="highlight-name">{greeting.name}</span>
            </h1>

            <div className="greeting-role">
              <span className="role-prefix">&lt;/&gt; </span>
              <span className="role-text">{displayText || greeting.role}</span>
              <span className="typing-cursor">_</span>
            </div>

            <p className="greeting-description">
              {greeting.subTitle}
            </p>

            <div className="hero-cta-row">
              <div className="hero-cta-buttons">
                <a
                  href={greeting.resumeDriveBackup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-hero-primary"
                >
                  <i className="fas fa-rocket"></i> View My Resume <i className="fas fa-arrow-right"></i>
                </a>

                <a
                  href={greeting.resumeLink || "/Arun_Kumar_Verma_Resume.pdf"}
                  download="Arun_Kumar_Verma_Resume.pdf"
                  rel="nofollow"
                  className="btn btn-hero-outline"
                >
                  <i className="fas fa-download"></i> Download Resume
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href={socialMediaLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  title="LinkedIn"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  href={socialMediaLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  title="GitHub"
                  aria-label="Arun Kumar Verma on GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href={socialMediaLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  title="Facebook"
                  aria-label="Arun Kumar Verma on Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href={socialMediaLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  title="Instagram"
                  aria-label="Arun Kumar Verma on Instagram"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href={socialMediaLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  title="YouTube"
                  aria-label="Arun Kumar Verma on YouTube"
                >
                  <i className="fab fa-youtube"></i>
                </a>
                <a
                  href={`mailto:${socialMediaLinks.gmail}`}
                  className="hero-social-link"
                  title="Email"
                  aria-label="Email Arun Kumar Verma"
                >
                  <i className="fas fa-envelope"></i>
                </a>
              </div>
            </div>

            {/* Bottom Glass Stats Bar */}
            <div className="hero-stats-card">
              <div className="hero-stat-item">
                <span className="stat-icon stat-icon-blue">
                  <i className="fas fa-briefcase"></i>
                </span>
                <div className="stat-text">
                  <span className="stat-num">2+</span>
                  <span className="stat-lbl">Years Experience</span>
                </div>
              </div>

              <div className="hero-stat-divider"></div>

              <div className="hero-stat-item">
                <span className="stat-icon stat-icon-purple">
                  <i className="fas fa-cubes"></i>
                </span>
                <div className="stat-text">
                  <span className="stat-num">8+</span>
                  <span className="stat-lbl">Projects Completed</span>
                </div>
              </div>

              <div className="hero-stat-divider"></div>

              <div className="hero-stat-item">
                <span className="stat-icon stat-icon-gold">
                  <i className="fas fa-star"></i>
                </span>
                <div className="stat-text">
                  <span className="stat-num">5+</span>
                  <span className="stat-lbl">Tech Stacks</span>
                </div>
              </div>
            </div>
          </div>
        </Fade>

        {/* Right: Tilted Gradient Photo Showcase + Floating Stack Card */}
        <Fade right duration={900} distance="40px">
          <div className="hero-visual-wrapper">
            <div className="hero-dot-grid" aria-hidden="true"></div>
            <div className="hero-glow-orb" aria-hidden="true"></div>

            <div className="hero-tilted-frame">
              <picture>
                <source
                  srcSet="/arun-kumar-verma.webp"
                  type="image/webp"
                />
                <img
                  src="/arun-kumar-verma.jpg"
                  alt="Arun Kumar Verma - Full Stack Developer"
                  width="800"
                  height="854"
                  decoding="async"
                  fetchpriority="high"
                  className="hero-main-photo"
                />
              </picture>
            </div>

            {/* Top-Right Pill */}
            <div className="floating-badge badge-top-right">
              <i className="fab fa-node-js colored"></i> Node.js &amp; Express
            </div>

            {/* Right-Side Vertical Tech Stack Card */}
            <div className="floating-stack-card">
              <div className="stack-item">
                <i className="devicon-react-original colored"></i>
                <span>React</span>
              </div>
              <div className="stack-item">
                <i className="devicon-nextjs-plain"></i>
                <span>Next.js</span>
              </div>
              <div className="stack-item">
                <i className="devicon-mongodb-plain colored"></i>
                <span>MongoDB</span>
              </div>
              <div className="stack-item">
                <i className="devicon-tailwindcss-original colored"></i>
                <span>Tailwind CSS</span>
              </div>
            </div>

            {/* Signature Tagline */}
            <div className="hero-signature-note">
              Let's Build<br />Something Great Together!
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
}
