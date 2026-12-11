"use client";

import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

const categories = ["All", "AI & Systems", "Full Stack", "Automation"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAllProjects, setShowAllProjects] = useState(false);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const visibleProjects =
    activeCategory === "All" && !showAllProjects
      ? filteredProjects.slice(0, 4)
      : filteredProjects;

  function handleCategoryChange(category) {
    setActiveCategory(category);
    setShowAllProjects(false);
  }

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Projects</p>
            <h2>Selected work that shows how I build.</h2>
            <p className="section-copy">
              A mix of AI-powered systems, observability platforms, full-stack products, and
              workflow automation.
            </p>
          </div>

          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? "is-active" : ""}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {activeCategory === "All" && filteredProjects.length > 4 ? (
          <div className="projects-actions">
            <button
              className="button button-secondary projects-toggle"
              type="button"
              onClick={() => setShowAllProjects((value) => !value)}
            >
              {showAllProjects
                ? "Show fewer projects"
                : `Explore all ${filteredProjects.length} projects`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
