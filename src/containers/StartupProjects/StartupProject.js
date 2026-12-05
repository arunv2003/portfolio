import React, {useState, useContext, useMemo} from "react";
import "./StartupProjects.scss";
import ProjectImageSlider from "./ProjectImageSlider";
import {bigProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  const {isDark} = useContext(StyleContext);
  const [activeCategory, setActiveCategory] = useState("All");

  const projects = useMemo(() => bigProjects.projects || [], []);

  const categories = useMemo(() => {
    const cats = new Set(["All"]);
    projects.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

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

        {/* Category Filter Pills */}
        {categories.length > 1 && (
          <div className="project-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="projects-grid">
          {filteredProjects.map((project, i) => {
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
      </div>
    </section>
  );
}
