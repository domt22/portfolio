import ChipHeroLoader from "./ChipHeroLoader";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-4.125rem)] flex items-center overflow-hidden bg-base-100">
      <div className="container mx-auto px-6 md:px-12 py-12 md:py-20">
        <div className="flex flex-col-reverse lg:flex-row-reverse items-center gap-15 lg:gap-30">
          
          {/* 3D Container */}
          <div className="perspective-1000 w-full max-w-100 lg:max-w-125">
            <ChipHeroLoader />
          </div>

          {/* Text Content */}
          <div className="flex flex-col text-center lg:text-left space-y-6 max-w-2xl">
            <div className="space-y-2">
              <span className="text-primary font-mono text-sm tracking-widest uppercase">Available for opportunities</span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-base-content">
                Dominykas <span className="text-primary">Tiapkov</span>
              </h1>
              <p className="text-2xl md:text-3xl font-medium text-base-content/80">
                Software & Embedded Developer
              </p>
            </div>

            <p className="text-lg md:text-xl text-base-content/70 leading-relaxed">
              Computer Science student at Lakehead University who enjoys experimenting with how systems work under the hood. 
              I enjoy everything from backend software development to integrating it with front-end interfaces or embedded devices.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a href="#projects" className="btn btn-primary px-8">
                View my projects
              </a>
              <a href="#contact" className="btn btn-outline px-8">
                Contact me
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}