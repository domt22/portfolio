export function Skills() {
    return (
        <section id="skills" className="bg-base-200 w-full flex flex-col justify-center items-center">
            <h2 className="text-4xl font-bold mb-8">Skills</h2>
            <div className="flex flex-col lg:flex-row gap-5">
                <div>
                    <h3>Languages & Frameworks</h3>
                    <div className="flex flex-wrap gap-2">
                        <div className="badge badge-primary">Java</div>
                        <div className="badge badge-primary">Spring Boot</div>
                        <div className="badge badge-primary">C/C++</div>
                        <div className="badge badge-primary">C#</div>
                        <div className="badge badge-primary">JavaScript</div>
                        <div className="badge badge-primary">Typescript</div>
                        <div className="badge badge-primary">Next.js</div>
                        <div className="badge badge-primary">React.js</div>
                        <div className="badge badge-primary">Express</div>
                        <div className="badge badge-primary">Node.js</div>
                        <div className="badge badge-primary">Python</div>
                        <div className="badge badge-primary">SQL</div>
                    </div>
                </div>
                <div>
                    <h3>Databases & Storage</h3>
                    <div className="flex flex-wrap gap-2">
                        <div className="badge badge-primary">PostgreSQL</div>
                        <div className="badge badge-primary">MongoDB</div>
                        <div className="badge badge-primary">MSSQL</div>
                        <div className="badge badge-primary">MySQL</div>
                    </div>
                </div>
            </div>
            <div className="flex gap-5">
                <div>
                    <h3>Tools, Cloud & DevOps</h3>
                    <div className="flex flex-wrap gap-2">
                        <div className="badge badge-primary">Git</div>
                        <div className="badge badge-primary">Github</div>
                        <div className="badge badge-primary">Postman</div>
                        <div className="badge badge-primary">Docker</div>
                        <div className="badge badge-primary">Kubernetes</div>
                        <div className="badge badge-primary">Azure</div>
                        <div className="badge badge-primary">AWS</div>
                    </div>
                </div>
                <div>
                    <h3>Methodologies & Practices</h3>
                    <div className="flex flex-wrap gap-2">
                        <div className="badge badge-primary">Agile</div>
                        <div className="badge badge-primary">Waterfall</div>
                        <div className="badge badge-primary">System Design</div>
                        <div className="badge badge-primary">Code Review</div>
                    </div>
                </div>
            </div>
        </section>
    );
}