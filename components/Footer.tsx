import Link from "next/link";

const currentYear = new Date().getFullYear();

// SVG Icons
export const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
		<g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5c.08-1.25-.27-2.48-1-3.5c.28-1.15.28-2.35 0-3.5c0 0-1 0-3 1.5c-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5c-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></g>
	</svg>
);

export const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
		<g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></g>
	</svg>
);

export const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
		<g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/></g>
	</svg>
);

export const FileDownIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
		<g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4m-8 10v-6m-3 3l3 3l3-3"/></g>
	</svg>
);

export function Footer() {
  return (
    <footer id="contact" className="bg-base-100 pt-32 pb-12 px-6 border-t border-base-300">
		<div className="max-w-6xl mx-auto">
			{/* Main Footer Content */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_auto] gap-16 mb-20">
				{/* Left Side: The Call to Action */}
				<div className="text-center md:text-left">
				<h2 className="text-4xl lg:text-5xl font-bold tracking-tighter text-base-content mb-6">
					Let&apos;s build <br />
					<span className="text-primary">something great.</span>
				</h2>
					<p className="text-lg text-base-content/70 max-w-sm mx-auto md:mx-0">
						Looking for software, backend or embedded roles. Feel free to reach out.
					</p>
				</div>

				{/* Right Side: The Links */}
				<div className="flex flex-col items-center md:items-end justify-center">
					<div className="grid grid-cols-2 w-fit lg:flex gap-x-8 gap-y-4 text-lg font-medium text-base-content/70">
						<a href="https://github.com/domt22" target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-primary transition-colors duration-300">
							<GithubIcon />
							GitHub
						</a>
						<a href="https://www.linkedin.com/in/dom-tiapkov/" target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-primary transition-colors duration-300">
							<LinkedinIcon />
							LinkedIn
						</a>
						<a href="mailto:tiapkov.dom@gmail.com" className="flex gap-3 hover:text-primary transition-colors duration-300">
							<MailIcon />
							Email
						</a>
						<a href="/resume.pdf" download className="flex gap-3 hover:text-primary transition-colors duration-300">
							<FileDownIcon />
							Resume
						</a>
					</div>
				</div>
			</div>

			{/* Bottom Bar: Copyright & Minimalist Divider */}
			<div className="pt-8 border-t border-base-300 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-base-content/70">
				<p>© {currentYear} Dominykas Tiapkov</p>
				<div className="flex gap-6">
					<span className="hover:text-primary transition-colors cursor-default">Available for work</span>
				</div>
			</div>
			<p className="mt-4 text-center text-xs text-base-content/70">
			This site uses cookie-free analytics.{" "}
			<Link href="/privacy" className="underline hover:text-primary">Privacy Policy</Link>
			</p>
		</div>
    </footer>
  );
}