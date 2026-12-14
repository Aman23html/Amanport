import { EXPERIENCES } from "../data/portfolioData";
import { ExternalLinkIcon } from "./Icons";

function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-400">
            02 / Experience
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Professional Experience
          </h2>
        </div>

        <div className="relative space-y-6 border-l border-zinc-800 pl-6 sm:pl-8">
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={idx}
              className="relative rounded-xl border border-zinc-800/90 bg-[#111116] p-6 transition hover:border-zinc-700"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-blue-400 bg-[#09090b] sm:-left-[39px]"
              />

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {exp.role}{" "}
                    <span className="font-normal text-zinc-400">&mdash;</span>{" "}
                    {exp.website ? (
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-400 transition hover:text-blue-300"
                      >
                        <span>{exp.company}</span>
                        <ExternalLinkIcon className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-blue-400">{exp.company}</span>
                    )}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500">{exp.type}</p>
                </div>

                <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300">
                  {exp.duration}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-300">
                {exp.responsibilities.map((item, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
