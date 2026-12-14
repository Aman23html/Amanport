import { EDUCATION } from "../data/portfolioData";

function AboutSection() {
  return (
    <section id="about" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Editorial Heading Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-400">
              01 / About
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Engineering practical software &amp; AI systems.
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              Focused on clean architecture, reliable APIs, and production-ready user experiences.
            </p>
          </div>

          {/* Editorial Content Column */}
          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              <p>
                I am pursuing a <strong className="font-semibold text-white">B.Tech in Electronics &amp; Communication Engineering</strong> at{" "}
                <strong className="font-semibold text-white">{EDUCATION.institution}</strong> (graduating in{" "}
                <strong className="font-semibold text-white">2027</strong>, <strong className="font-semibold text-white">CGPA: 8.70/10</strong>).
              </p>
              <p>
                My core interests lie in <strong className="font-semibold text-white">Full Stack Development</strong>,{" "}
                <strong className="font-semibold text-white">Backend Engineering</strong>, and{" "}
                <strong className="font-semibold text-white">Generative AI</strong>. I have built and shipped real-world web platforms—from NGO donation portals and payment-integrated operations dashboards to full-stack financial trackers and RAG & LLM-powered assistants.
              </p>
              <p>
                I enjoy diving into system architecture, designing clean REST APIs and database schemas, and turning practical ideas into dependable, intelligent products.
              </p>
            </div>

            {/* Compact Key Facts Strip */}
            <div className="grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-6 sm:grid-cols-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  University
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-200">BIT Sindri</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Degree
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-200">B.Tech ECE</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Graduation
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-200">2027</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Academic
                </p>
                <p className="mt-1 text-sm font-medium text-blue-400">CGPA 8.70/10</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
