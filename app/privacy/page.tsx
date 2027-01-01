import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Dominykas Tiapkov",
};

export default function Privacy() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16 text-base-content leading-relaxed">
      <Link href="/" className="text-primary hover:underline">← Back to home</Link>

      <h1 className="text-4xl font-bold tracking-tighter mt-8">Privacy Policy</h1>
      <p className="mt-2 text-sm text-base-content/70">Last updated: December 2026</p>

      <p className="mt-6">
        This is the personal portfolio of Dominykas Tiapkov. I collect as little data as possible.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Website analytics</h2>
      <p>
        This site uses Cloudflare Web Analytics to understand basic traffic, such as page views,
        referring websites, country, and browser or device type. It does not use cookies or local
        storage, or track you across websites. I see summarized statistics, which I use to
        maintain and improve this site.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Hosting</h2>
      <p>
        This site is hosted on Cloudflare Pages. To deliver and protect it, Cloudflare may process
        technical information such as your IP address, browser details and the time of your request.
        Its security features may also set strictly necessary cookies to tell real visitors from
        bots. See{" "}
        <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-primary underline">
          Cloudflare&apos;s privacy policy
        </a>
        .
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Contacting me</h2>
      <p>
        If you email me, I receive your email address and whatever you include. I use it to read and
        reply to you. I do not sell it or add it to mailing lists.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">External links</h2>
      <p>Sites I link to, such as GitHub and LinkedIn, have their own privacy policies.</p>

      <h2 className="text-xl font-semibold mt-8 mb-2">Your rights and questions</h2>
      <p>
        Depending on where you live, you may have the right to access, correct or delete personal
        information I hold about you. Contact me at{" "}
        <a href="mailto:tiapkov.dom@gmail.com" className="text-primary underline">tiapkov.dom@gmail.com</a>.
      </p>
    </main>
  );
}