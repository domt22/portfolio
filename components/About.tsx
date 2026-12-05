import Image from "next/image";

export function About() {
    return (
        // <section id="about" className="bg-base-200 flex space-x-10 px-10 py-10">
        <section id="about" className="bg-base-200 flex flex-col lg:flex-row gap-10 space-x-10 mx-auto px-10 py-20 w-full">
            <div>
                <h2 className="text-4xl font-bold mb-8 border-b-2 border-base-content">About Me</h2>
                <div className="space-y-4">
                    <p>
                        I'm a Computer Science student at Lakehead University
                        with a strong interest in backend development,
                        embedded systems, and infrastructure.
                    </p>

                    <p>
                        I enjoy building practical projects that span multiple
                        areas of software engineering, from Spring Boot APIs
                        and self-hosted services to ESP32-based embedded
                        devices.
                    </p>

                    <p>
                        Outside of application development, I spend time
                        working with Linux servers, Docker, networking,
                        and homelab technologies to better understand how
                        software operates in real-world environments.
                    </p>

                    <p>
                        Currently, I'm focused on expanding my backend
                        engineering skills while exploring the intersection
                        of software, hardware, and connected systems.
                    </p>
                </div>
                {/* Add the actual resume to public I guess and reference it in the anchor element */}
                <a className="btn btn-neutral mt-6" href="#" download>Download Resume</a>
            </div>
            <Image className="rounded-2xl" src="/images/placeholder.jpg" alt="Portfolio Image" width={400} height={400} loading="eager"></Image>
        </section>
    );
}