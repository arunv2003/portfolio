import React, {useContext} from "react";
import "./StartupProjects.scss";
import ProjectImageSlider from "./ProjectImageSlider";
import {bigProjects, otherProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  const {isDark} = useContext(StyleContext);
  const projects = bigProjects.projects || [];

  if (!bigProjects.display) {
    return null;
  }

  return (
    <section className={`projects-section ${isDark ? "dark-projects" : "light-projects"}`} id="projects">
      <div className="projects-container-main">
        <Fade bottom duration={800} distance="20px">
          <div className="section-header">
            <h2 className="section-title">{bigProjects.title}</h2>
          </div>
        </Fade>

        <div className="projects-grid">
          {projects.map((project, i) => {
            return (
              <Fade bottom duration={650} delay={i * 60} key={project.projectName}>
                <div className="modern-project-card">
                  {/* Top Image Preview */}
                  {project.images && project.images.length > 0 && (
                    <ProjectImageSlider
                      images={project.images}
                      projectName={project.projectName}
                    />
                  )}

                  {/* Card Body */}
                  <div className="project-card-body">
                    <div className="project-card-content">
                      <h3 className="project-heading">
                        {project.icon && <span className="project-title-icon">{project.icon}</span>}
                        <span>{project.projectName}</span>
                      </h3>
                      {project.projectDesc && (
                        <p className="project-summary">{project.projectDesc}</p>
                      )}

                      {/* Tech Stack Pills */}
                      {project.techStack && (
                        <div className="tech-stack-row">
                          {project.techStack.map((tech, tIdx) => (
                            <span key={tIdx} className="tech-pill font-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Action Link */}
                    {project.footerLink && (
                      <div className="project-actions-row">
                        {project.footerLink.map((link, lIdx) => (
                          <a
                            key={lIdx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="visit-project-link"
                          >
                            <span>{link.name}</span>
                            <i className={link.icon || "fas fa-external-link-alt"}></i>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Fade>
            );
          })}
        </div>

        {otherProjects.display && otherProjects.projects?.length > 0 && (
          <div className="other-projects-block">
            <h3 className="other-projects-heading">{otherProjects.title}</h3>
            <div className="other-projects-grid">
              {otherProjects.projects.map((item) => (
                <div className="other-project-card" key={item.projectName}>
                  <div className="other-project-top">
                    <span className="other-project-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    <h4 className="other-project-title">{item.projectName}</h4>
                  </div>
                  <p className="other-project-desc">{item.projectDesc}</p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="other-project-link"
                  >
                    <span>Visit Project</span>
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
