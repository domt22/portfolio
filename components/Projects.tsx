import React from 'react';

const projects = [
  {
    title: "ESP32 Hardware Vault",
    status: "In Progress",
    description: "Embedded password manager featuring OLED, NFC, and a locally hosted dashboard.",
    technologies: ["ESP32", "ESP-IDF", "NFC", "C/C++"]
  },
  {
    title: "Full-Stack CRUD Application",
    status: "In Progress",
    description: "Robust enterprise-grade application built with Spring Boot, PostgreSQL, Next.js, and Docker.",
            technologies: ["Spring Boot", "PostgreSQL", "Next.js", "Docker"]
  },
  {
    title: "Homelab Infrastructure",
    status: "In Progress",
    description: "Self-hosted Ubuntu server running Docker workloads, game servers, and local AI instances.",
    technologies: ["Linux", "Docker", "Networking"]
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6 bg-base-100 w-full">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-5">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-base-content">
            Projects.
          </h2>
        </div>

        {/* Projects List - Vertical Stack for high-end feel */}
        <div className="flex flex-lag flex-col divide-y divide-base-300">
          {projects.map((p, idx) => (
            <div 
              key={idx} 
              className="group py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-all duration-500">
              {/* Project Title & Status */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-widiter text-primary">
                    {p.status}
                  </span>
                  <span className="h-px w-8 bg-base-content/20" />
                </div>
                <h3 className="text-3xl md:text-4xl font-semibold text-base-content group-hover:text-primary transition-colors duration-300">
                  {p.title}
                </h3>
              </div>

              {/* Project Description */}
              <div className="lg:col-span-4">
                <p className="text-lg text-base-content/60 leading-relaxed">
                  {p.description}
                </p>
              </div>

              {/* Technologies - Subtle Metadata */}
              <div className="lg:col-span-3">
                <div className="flex flex-wrap gap-2">
                  {p.technologies.map((tech) => (
                    <span key={tech} className="text-sm font-medium text-base-content/40 group-hover:text-base-content/80 transition-colors duration-300 after:content-['_•'] last:after:hidden">
                      {tech}
                    </span>
                    
                  ))}
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}