function HeroSection({ resume, loading, error, onOpenAbout }) {
  const name = resume?.name || "Aman Kumar";
  const role =
    resume?.experience?.[0]?.role || "Full Stack Developer & AI Enthusiast";

  // Build a clean 2-line short intro from backend resume data
  const topSkills = resume?.skills?.slice(0, 5).join(", ");
  const shortIntro = resume?.experience?.[0]?.description
    ? resume.experience[0].description
    : topSkills
      ? `Building responsive web apps and AI-powered tools with ${topSkills}.`
      : "Full Stack Developer building modern web platforms and AI-powered applications.";

  return (
    <section className="rounded-xl border border-blue-900/60 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-6 shadow-lg sm:p-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        {/* Profile Image from frontend/public/profile.png */}
        <img
          src="/profile.png"
          alt={name}
          className="h-32 w-32 shrink-0 rounded-xl border-2 border-blue-500/60 object-cover shadow-md sm:h-36 sm:w-36"
        />

        {/* Hero Details */}
        <div className="flex-1 text-center sm:text-left">
          <span className="inline-block rounded-xl bg-blue-900/70 px-3 py-1 text-xs font-medium text-blue-200">
            {role}
          </span>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            {loading ? "Loading profile..." : name}
          </h2>

          {/* Short 2-line intro */}
          <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-blue-100/90">
            Full Stack Developer skilled in React.js, Node.js, and MongoDB, with hands-on experience building production-ready web applications, business dashboards, and REST APIs. Exploring AI Engineering with practical knowledge of LLMs, RAG, Groq API, and prompt engineering, backed by strong programming fundamentals and problem-solving skills.
          </p>

          {/* Basic details from backend */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-blue-200 sm:justify-start">
            {resume?.email && (
              <span className="rounded-xl border border-blue-800/80 bg-slate-900/80 px-3 py-1.5">
                {resume.email}
              </span>
            )}
            {resume?.total_experience_years !== null &&
              resume?.total_experience_years !== undefined && (
                <span className="rounded-xl border border-blue-800/80 bg-slate-900/80 px-3 py-1.5">
                  {resume.total_experience_years} yrs experience
                </span>
              )}
            {resume?.education?.[0] && (
              <span className="rounded-xl border border-blue-800/80 bg-slate-900/80 px-3 py-1.5">
                {resume.education[0]}
              </span>
            )}
          </div>

          {error && (
            <p className="mt-3 rounded-xl border border-red-800/70 bg-red-950/60 px-3 py-2 text-xs text-red-200">
              Backend note: {error}
            </p>
          )}

          <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
            <button
              type="button"
              onClick={onOpenAbout}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Read About Me &amp; Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
