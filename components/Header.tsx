'use client';

// Shared look for the two floating mobile orbs
const orb = 'btn btn-circle size-12 pointer-events-auto bg-base-100/40 backdrop-blur-lg backdrop-saturate-150 border border-base-content/10 inset-ring inset-ring-white/30 shadow-lg';

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full max-lg:pointer-events-none lg:bg-base-100/70 lg:backdrop-blur-md lg:border-b lg:border-base-content/10">
            <div>
                {/* Mobile menu toggle */}
                <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />

                {/* Overlay to close menu when clicking outside */}
                <label htmlFor="navbar-1-toggle" className="fixed inset-0 hidden pointer-events-auto max-lg:peer-checked:block"></label>

                <div className="navbar px-4 md:px-8">
                    <div className="navbar-start">
                        {/* Mobile menu orb */}
                        <label htmlFor="navbar-1-toggle" className={`${orb} lg:hidden`}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </label>

                        {/* Desktop logo */}
                        <a href="#top" className="btn btn-ghost text-xl font-bold tracking-tighter border hover:scale-110 transition-transform size-12 rounded-full hover:invert hidden lg:flex">DT</a>
                    </div>

                    {/* Desktop menu */}
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 gap-2">
                            <li><a href="#about" className="hover:text-primary transition-colors rounded-xl">About</a></li>
                            <li><a href="#projects" className="hover:text-primary transition-colors rounded-xl">Projects</a></li>
                            <li><a href="#skills" className="hover:text-primary transition-colors rounded-xl">Skills</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors rounded-xl">Contact</a></li>
                        </ul>
                    </div>

                    <div className="navbar-end">
                        {/* Could put a "Resume" button or "Contact Me" button here later */}
                        <a href="#contact" className="btn btn-ghost btn-sm md:btn-md border-base-300 rounded-xl hover:border-primary transition-all hidden lg:flex">
                            Let&apos;s Talk
                        </a>
                        {/* Mobile logo orb */}
                        <a href="#top" className={`${orb} text-xl font-bold tracking-tighter active:scale-95 lg:hidden`}>DT</a>
                    </div>
                </div>

                {/* Mobile dropdown menu: a floating card under the left orb */}
                <div className="absolute top-full left-4 z-10 pointer-events-auto rounded-2xl border border-base-content/10 bg-base-100/70 backdrop-blur-lg backdrop-saturate-150 invisible opacity-0 transition-[opacity,visibility] duration-150 peer-checked:visible peer-checked:opacity-100 md:left-8 lg:hidden">
                    <ul className="menu p-2 w-56">
                        <li><a href="#about" onClick={() => document.getElementById('navbar-1-toggle')?.click()}>About</a></li>
                        <li><a href="#projects" onClick={() => document.getElementById('navbar-1-toggle')?.click()}>Projects</a></li>
                        <li><a href="#skills" onClick={() => document.getElementById('navbar-1-toggle')?.click()}>Skills</a></li>
                        <li><a href="#contact" onClick={() => document.getElementById('navbar-1-toggle')?.click()}>Contact</a></li>
                    </ul>
                </div>
            </div>
        </header>
    );
}