'use client';
export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full bg-base-100/70 backdrop-blur-md border-b border-base-content/10">
            <div className="max-lg:collapse">
                {/* Mobile menu toggle */}
                <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
                
                {/* Overlay to close menu when clicking outside */}
                <label htmlFor="navbar-1-toggle" className="fixed inset-0 hidden max-lg:peer-checked:block"></label>
                
                <div className="collapse-title cursor-default navbar px-4 md:px-8">
                    <div className="navbar-start">
                        {/* Mobile menu button */}
                        <label htmlFor="navbar-1-toggle" className="btn btn-ghost lg:hidden btn-circle">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </label>

                        {/* Logo */}
                        <a href="/" className="btn btn-ghost text-xl font-bold tracking-tighter border hover:scale-110 transition-transform size-12 rounded-full hover:invert hidden sm:flex">DT</a>
                    </div>

                    {/* Desktop menu */}
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 gap-2">
                            <li><a href="#about" className="hover:text-primary transition-colors rounded-xl">About</a></li>
                            <li><a href="#skills" className="hover:text-primary transition-colors rounded-xl">Skills</a></li>
                            <li><a href="#projects" className="hover:text-primary transition-colors rounded-xl">Projects</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors rounded-xl">Contact</a></li>
                        </ul>
                    </div>

                    <div className="navbar-end">
                        {/* Could put a "Resume" button or "Contact Me" button here later */}
                        <a href="#contact" className="btn btn-ghost btn-sm md:btn-md border-base-300 rounded-xl hover:border-primary transition-all hidden sm:flex">
                            Let's Talk
                        </a>
                        {/* Replace with Contact with DT when it is hidden */}
                        <a href="/" className="btn btn-ghost text-xl font-bold tracking-tighter border hover:scale-110 transition-transform size-12 rounded-full hover:invert sm:hidden">DT</a>
                    </div>
                </div>

                {/* Mobile dropdown menu */}
                <div className="collapse-content lg:hidden bg-base-100 border-b border-base-content/10">
                    <ul className="menu p-4 w-56">
                        <li><a href="#about" onClick={() => document.getElementById('navbar-1-toggle')?.click()}>About</a></li>
                        <li><a href="#skills" onClick={() => document.getElementById('navbar-1-toggle')?.click()}>Skills</a></li>
                        <li><a href="#projects" onClick={() => document.getElementById('navbar-1-toggle')?.click()}>Projects</a></li>
                        <li><a href="#contact" onClick={() => document.getElementById('navbar-1-toggle')?.click()}>Contact</a></li>
                    </ul>
                </div>
            </div>

            
        </header>
    );
}