import { ACHIEVEMENTS, EDUCATION } from "../data/portfolioData";

function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-zinc-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Achievements */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-400">
              05 / Achievements
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Recognition, Hackathons &amp; Certifications
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-zinc-800/90 bg-[#111116] p-4 transition hover:border-zinc-700"
                >
                  <span className="inline-block rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] text-blue-300">
                    {item.badge}
                  </span>
                  <h3 className="mt-2.5 text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education (Compact Column) */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-400">
              06 / Education
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Academic Background
            </h2>

            <div className="mt-6 rounded-xl border border-zinc-800/90 bg-[#111116] p-6">
              <span className="inline-block rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300">
                {EDUCATION.period}
              </span>

              <h3 className="mt-4 text-lg font-bold text-white">
                {EDUCATION.institution}
              </h3>

              <p className="mt-1.5 text-sm text-zinc-300">{EDUCATION.degree}</p>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  CGPA
                </span>
                <span className="font-mono text-base font-bold text-blue-400">
                  {EDUCATION.cgpa}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
