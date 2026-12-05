import Image from "next/image";

export function Hero() {
    return (
        <section id="hero" className="hero bg-base-200 min-h-full">
            <div className="hero-content max-w-[85vw] flex-col lg:flex-row-reverse">
                <div className="hover-3d ml-5 mr-5">
                    {/* content */}
                    <figure className="max-w-200 rounded-2xl">
                        <Image src="/images/placeholder.jpg" alt="Hero Image" width={600} height={600} loading="eager"></Image>
                    </figure>
                    {/* 8 empty divs needed for the 3D effect */}
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
                <div>
                    <h1 className="text-5xl font-bold">Dominykas Tiapkov</h1>
                    <p className="py-6">
                        Computer Science student attending Lakehead University passionate about building software, exploring systems, and developing solutions that bridge backend engineering with embedded technology.
                    </p>
                    <a href="#projects" className="btn btn-primary m-5 ml-0">View my projects</a>
                    <a href="#contact" className="btn btn-secondary">Contact me</a>
                </div>
            </div>
        </section>
    );
}