export function Projects() {
    const projects = [
        {
            title: "ESP32 Hardware Vault (In Progress)",
            description: "Embedded password manager featuring OLED, NFC, and a locally hosted dashboard.",
            technologies: ["ESP32", "ESP-IDF", "NFC", "C/C++"]
        },
        {
            title: "CRUD Application (In Progress)",
            description: "Full-stack application built with Spring Boot, PostgreSQL, Next.js, and Docker.",
            technologies: ["Spring Boot", "PostgreSQL", "Next.js", "Docker"]
        },
        {
            title: "Homelab Infrastructure",
            description: "Self-hosted Ubuntu server running Docker workloads, game servers, and local AI.",
            technologies: ["Linux", "Docker", "Networking"]
        }
    ];
    return (
        <section id="projects" className="bg-base-200 py-20">
            <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>
            <div className="flex flex-wrap justify-center gap-5">
               {projects.map((p) => (
                        <div key={p.title} className="card bg-base-100 w-96 h-full shadow-sm">
                        <div className="card-body">
                            <h2 className="card-title">{p.title}</h2>
                            <p>{p.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {p.technologies.map((tech) => (
                                    <div key={tech} className="badge badge-primary">{tech}</div>
                                    ))}
                            </div>
                        </div>
                        </div>
                    ))} 
            </div>
            
        </section>
    );
}
