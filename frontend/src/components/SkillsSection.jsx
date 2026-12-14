import { SKILL_CATEGORIES } from "../data/portfolioData";

function SkillsSection() {
  return (
    <section id="skills" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-400">
            04 / Technical Skills
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technologies &amp; Core Foundations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-zinc-800/90 bg-[#111116] p-5 transition hover:border-zinc-700"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                {category.title}
              </h3>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
