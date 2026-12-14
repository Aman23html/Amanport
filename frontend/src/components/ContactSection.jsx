import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard permission is blocked
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-[#111116] via-[#111116] to-blue-950/20 p-8 sm:p-12">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-400">
            07 / Contact
          </p>

          <h2 className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Have a problem worth solving? Let&apos;s build something meaningful.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            I&apos;m open to Software Development Engineer, Full Stack, and Generative AI opportunities. Reach out directly via email or connect on GitHub and LinkedIn.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              <MailIcon className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
            >
              {copied ? "Copied!" : "Copy Email"}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
