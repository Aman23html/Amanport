import { PROFILE } from "../data/portfolioData";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const HERO_TECH = ["React.js", "Next.js", "Node.js", "FastAPI", "MongoDB", "Groq LLM"];

function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-800/70 py-16 sm:py-24"
    >
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Core Identity & CTAs */}
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Open to Software Engineering &amp; AI Roles</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-3 font-mono text-sm font-medium text-blue-400 sm:text-base">
            {PROFILE.title}
          </p>

          <p className="mt-5 max-w-2xl text-lg font-medium leading-snug text-zinc-200 sm:text-xl">
            &ldquo;{PROFILE.heroHeadline}&rdquo;
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {PROFILE.heroDescription}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              View Projects
            </a>

            <a
              href={PROFILE.resumePath}
              download="Aman_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-zinc-500 hover:bg-zinc-800"
            >
              <DownloadIcon className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links & Tech Indicators */}
          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-zinc-800/80 pt-6">
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-700">&bull;</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-zinc-700">&bull;</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
              >
                <MailIcon className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>

            <div className="hidden h-4 w-px bg-zinc-800 sm:block" />

            <div className="flex flex-wrap gap-1.5">
              {HERO_TECH.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-800 bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Profile Photograph */}
        <div className="flex justify-center lg:col-span-4 lg:justify-end">
          <div className="relative rounded-2xl border border-zinc-800 bg-[#111116] p-3 shadow-2xl">
            <img
              src="/profile.png"
              alt="Aman Kumar"
              className="h-64 w-64 rounded-xl object-cover sm:h-72 sm:w-72"
            />
            <div className="mt-3 flex items-center justify-between px-1 text-xs text-zinc-400">
              <span>BIT Sindri &rsquo;27</span>
              <span className="font-mono text-blue-400">CGPA 8.70</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
