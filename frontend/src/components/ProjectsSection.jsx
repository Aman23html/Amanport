import { useState } from "react";
import { FEATURED_PROJECTS, OTHER_PROJECTS } from "../data/portfolioData";
import { CloseIcon, ExternalLinkIcon, GitHubIcon } from "./Icons";

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-400">
              03 / Projects
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Featured Software &amp; AI Products
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Selected full-stack systems, AI integrations, and production client platforms.
            </p>
          </div>
        </div>

        {/* Flagship Featured Projects */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#111116] p-6 transition hover:border-blue-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium text-blue-400">
                    0{index + 1} &bull; {project.category}
                  </span>
                  <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-300">
                    Featured
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-blue-300">
                  {project.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                {/* Key Features */}
                <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-zinc-800/80 pt-4 text-xs text-zinc-300 sm:grid-cols-2">
                  {project.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-4">
                {/* Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links & View Details */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition hover:text-white"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 transition hover:text-blue-300"
                      >
                        <ExternalLinkIcon className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-blue-500/50 hover:text-white"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Verified Production & Client Projects */}
        <div className="mt-10">
          <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
            Production &amp; Client Platforms
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {OTHER_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#111116] p-5 transition hover:border-zinc-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] text-blue-400">
                        {project.category}
                      </span>
                      <h4 className="mt-1 text-base font-semibold text-white">
                        {project.name}
                      </h4>
                    </div>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-blue-500/40 hover:text-white"
                      >
                        <span>Visit</span>
                        <ExternalLinkIcon className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/70 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-zinc-800 bg-zinc-900/70 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-medium text-blue-400 transition hover:text-blue-300"
                  >
                    View Details &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* View Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-[#111116] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <p className="font-mono text-xs text-blue-400">
                  {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-bold text-white"
                >
                  {selectedProject.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 transition hover:text-white"
                aria-label="Close project details"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {selectedProject.description}
            </p>

            <div className="mt-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Key Features
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-zinc-300">
                {selectedProject.features.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-zinc-800 pt-4">
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-500"
                >
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                  <span>Open Live Site</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
