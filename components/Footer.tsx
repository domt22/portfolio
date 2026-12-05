const currentYear = new Date().getFullYear();

export function Footer() {
    return (
        <footer id="contact" className="footer footer-center bg-base-300 p-10">
            <aside>
                <h2 className="text-2xl font-bold">Let's Connect</h2>
                <div className="flex gap-4">
                    <a href="https://github.com/domt22" target='_blank'>GitHub</a>
                    <a href="https://www.linkedin.com/in/dom-tiapkov/" target="_blank">LinkedIn</a>
                    <a href="mailto:tiapkov.dom@gmail.com">Email</a>
                    <a href="#" download> Resume</a>
                </div>

                <p>
                    © {currentYear} Dominykas Tiapkov
                </p>
            </aside>
        </footer>
    );
}