import React from "react";
import SpotlightCard from "../SpotlightCard";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { PROJECTS } from "../../config/data";

function Projects() {
  return (
    <main>
      <div className="bg-grid" aria-hidden="true" />

      <section id="project" className="section">
        <div className="wrap">
          <span className="section-label">Projects</span>
          <h1 className="section-title">Things I've built.</h1>
          <p className="section-desc">
            Production applications and backend systems — with a focus on architecture,
            performance, and real-world impact.
          </p>

          {/* Featured projects — full-width cards */}
          <div className="projects-featured-list">
            {PROJECTS.filter(p => p.featured).map((project, i) => (
              <SpotlightCard key={i} style={{ display: "block" }}>
                <div className="project-featured-inner">
                  <div className="project-featured-layout">
                    <div className="project-featured-top">
                      <div className="project-icon">{project.icon}</div>
                      <div className="project-links project-links-mobile">
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noreferrer" aria-label="Source code">
                            <FiGithub />
                          </a>
                        )}
                        {project.demo && (
                          <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
                            <FiExternalLink />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="project-featured-body">
                      <div className="project-featured-head">
                        <div>
                          <h2 className="project-name">{project.title}</h2>
                          <p className="project-subtitle">{project.subtitle}</p>
                        </div>
                        <div className="project-links project-links-desktop">
                          {project.github && (
                            <a href={project.github} target="_blank" rel="noreferrer" aria-label="Source code">
                              <FiGithub />
                            </a>
                          )}
                          {project.demo && (
                            <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
                              <FiExternalLink />
                            </a>
                          )}
                        </div>
                      </div>

                      <p className="project-desc" style={{ marginBottom: "1rem" }}>{project.description}</p>

                      <ul className="project-bullets">
                        {project.bullets.map((b, bi) => (
                          <li key={bi}>
                            <span className="project-bullet-icon" aria-hidden="true">▸</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="project-tech">
                        {project.tech.map(t => (
                          <span className="badge-tech" key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Grid for other projects */}
          <div className="projects-grid">
            {PROJECTS.filter(p => !p.featured).map((project, i) => (
              <SpotlightCard key={i}>
                <div className="project-card-inner">
                  <div className="project-header">
                    <div className="project-icon">{project.icon}</div>
                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" aria-label="Source code">
                          <FiGithub />
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
                          <FiExternalLink />
                        </a>
                      )}
                    </div>
                  </div>

                  <h2 className="project-name">{project.title}</h2>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map(t => (
                      <span className="badge-tech" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Projects;
