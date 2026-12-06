import React, {useContext} from "react";
import "./Footer.scss";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import {greeting, socialMediaLinks} from "../../portfolio";

export default function Footer() {
  const {isDark} = useContext(StyleContext);
  const currentYear = new Date().getFullYear();

  
  return (
    <Fade bottom duration={800} distance="10px">
      <footer className={`modern-footer ${isDark ? "dark-footer" : "light-footer"}`}>
        <div className="footer-container">
          <div className="footer-social-links">
            <a
              href={socialMediaLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              title="GitHub"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href={socialMediaLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href={socialMediaLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              title="Facebook"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href={socialMediaLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              title="Instagram"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href={socialMediaLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              title="YouTube"
              aria-label="YouTube"
            >
              <i className="fab fa-youtube"></i>
            </a>
            <a
              href={`mailto:${socialMediaLinks.gmail}`}
              className="footer-social-btn"
              title="Email"
              aria-label="Email"
            >
              <i className="fas fa-envelope"></i>
            </a>
          </div>

          <div className="footer-bottom-text">
            <p className="copyright-text">
              &copy; {currentYear} {greeting.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </Fade>
  );
}
