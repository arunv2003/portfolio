import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./About.scss";
import {aboutSection, greeting, socialMediaLinks} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function About() {
  const {isDark} = useContext(StyleContext);

  if (!aboutSection.display) {
    return null;
  }

  return (
    <section className={`about-section ${isDark ? "dark-about" : "light-about"}`} id="about">
      <div className="about-container">
        <Fade bottom duration={800} distance="20px">
          <div className="section-header">
            <h2 className="section-title">{aboutSection.title}</h2>
          </div>
        </Fade>

        <div className="about-grid">
          <Fade left duration={800} distance="30px">
            <div className="about-narrative-card">
              <div className="about-identity-header">
                <picture className="about-avatar-picture">
                  <source srcSet="/arun-kumar-verma.webp" type="image/webp" />
                  <img
                    src="/arun-kumar-verma.jpg"
                    alt="Arun Kumar Verma - Full Stack Developer (MERN Stack)"
                    width="72"
                    height="77"
                    loading="lazy"
                    className="about-avatar-img"
                  />
                </picture>
                <div className="about-identity-meta">
                  <h3 className="about-identity-name">{greeting.name}</h3>
                  <p className="about-identity-role">{greeting.role} (MERN Stack)</p>
                  <div className="about-quick-links">
                    <a href="#skills">Skills</a>
                    <a href="#experience">Experience</a>
                    <a href="#projects">Projects</a>
                  </div>
                </div>
              </div>

              <p className="narrative-text">
                {aboutSection.description}
              </p>
              <div className="narrative-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon"><i className="fas fa-check-circle"></i></span>
                  <span><strong>Full Lifecycle Engineering:</strong> From wireframing React interfaces to containerizing backend services on Linux.</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon"><i className="fas fa-check-circle"></i></span>
                  <span><strong>Security, Auth &amp; Data Protection:</strong> Granular RBAC, JWT &amp; OAuth 2.0, Bcrypt hashing, API rate limiting, CORS/Helmet headers, input sanitization, and secure HMAC webhook verification.</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon"><i className="fas fa-check-circle"></i></span>
                  <span><strong>Reliability &amp; Scale:</strong> Scalable relational schemas, NoSQL caching, and zero-downtime PM2/Nginx deployments.</span>
                </div>
              </div>

              <div className="about-social-profiles" aria-label="Official Social Profiles">
                <a href={socialMediaLinks.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href={socialMediaLinks.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">
                  <i className="fab fa-github"></i>
                </a>
                <a href={socialMediaLinks.facebook} target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href={socialMediaLinks.instagram} target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href={socialMediaLinks.youtube} target="_blank" rel="noopener noreferrer" title="YouTube" aria-label="YouTube">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </Fade>

          <Fade right duration={800} distance="30px">
            <div className="about-stats-cards">
              {aboutSection.stats.map((stat, idx) => (
                <div className="stat-card" key={idx}>
                  <div className="stat-icon-wrapper">
                    <i className={stat.icon}></i>
                  </div>
                  <div className="stat-content">
                    <h3 className="stat-title">{stat.title}</h3>
                    <p className="stat-desc">{stat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}
