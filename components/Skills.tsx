const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "C/C++", "C#", "JavaScript", "TypeScript", "Python", "SQL"]
  },
  {
    title: "Frameworks & Runtimes", // Or "Frameworks & Libraries"
    skills: ["Spring Boot", "Next.js", "React.js", "Node.js", "Express"]
  },
  {
    title: "Databases & Storage",
    skills: ["PostgreSQL", "MongoDB", "MSSQL", "MySQL"]
  },
  {
    title: "Tools, Cloud & DevOps",
    skills: ["Git", "GitHub", "Postman", "Docker", "Kubernetes", "Azure", "AWS"]
  },
  {
    title: "Methodologies & Practices",
    skills: ["Agile", "Waterfall", "System Design", "Code Review"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-32 px-6 bg-base-100 w-full flex flex-col items-center">
      <div className="max-w-6xl w-full">
        {/* Section Header - Minimalist & Bold */}
        <div className="mb-24">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-base-content">
            Capabilities.
          </h2>
          <p className="mt-6 text-lg text-base-content/50 max-w-lg leading-relaxed">
            Specializing in building scalable, high-performance backend systems 
            and modern, interactive web interfaces.
          </p>
        </div>

        {/* The Grid - Using a 4-column layout for desktop to spread the text out */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-12 gap-y-20">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="flex flex-col space-y-8">
              {/* Category Label - Small, uppercase, spaced out */}
              <h3 className="text-xs uppercase tracking-[0.3em] text-primary font-bold opacity-80">
                {category.title}
              </h3>
              
              {/* Skill List - Large, clean, and impactful */}
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li 
                    key={skill} 
                    className="text-2xl md:text-3xl font-medium text-base-content/70 hover:text-primary transition-all duration-300 cursor-default group flex items-center"
                  >
                    <span className="w-0 h-px bg-primary transition-all duration-300" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}