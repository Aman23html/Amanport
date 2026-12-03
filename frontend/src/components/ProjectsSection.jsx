const FEATURED_PROJECTS = [
  {
    name: "HireMe AI — Personal Portfolio Assistant",
    tag: "React + FastAPI + Groq AI",
    link: "https://github.com/Aman23html/hireme-ai",
    summary:
      "Personal AI portfolio that reads my resume and skill PDFs from the backend and answers HR interview questions in a clean, point-wise format.",
  },
  {
    name: "Codepedia Solutions",
    tag: "Web Platform / EMS",
    link: "https://www.codepediasolutions.com/",
    summary:
      "Contributed to Codepedia's Employee Management System (EMS), improving role-based employee workflows, authentication features, and dashboard experience.",
  },
  {
    name: "Kanya Jagriti Foundation",
    tag: "Live NGO Platform",
    link: "https://kanyajagriti.org/",
    summary:
      "Developed and maintained the live NGO website with responsive UI, donation workflows, and production performance improvements.",
  },
  {
    name: "Expense Tracker",
    tag: "React + Node.js + MongoDB",
    link: "https://github.com/Aman23html/expense-tracker",
    summary:
      "Full-stack personal finance and expense management app with JWT authentication, spending analytics, transaction CRUD, and Excel export.",
  },
  {
    name: "Grades Buddy",
    tag: "Built with WordPress",
    link: "https://gradesbuddy.com/",
    summary:
      "Created using WordPress as an EdTech / Online Expert Marketplace platform.",
    businessOverview: [
      {
        label: "Business category",
        value: "EdTech / Online Expert Marketplace",
      },
      {
        label: "Core business",
        value:
          "Connecting students and clients with qualified experts for academic, technical and professional project assistance.",
      },
      {
        label: "Target market",
        value: "Students, researchers, graduates and skilled professionals.",
      },
      {
        label: "Service delivery",
        value:
          "Online applications, expert screening, community onboarding, project allocation and digital submissions.",
      },
      {
        label: "Revenue opportunity",
        value:
          "Paid tutoring and project-based academic or professional services; the precise revenue model needs confirmation.",
      },
      {
        label: "Value proposition",
        value:
          "Helping experts monetize their knowledge while gaining practical experience and helping learners access specialized expertise.",
      },
    ],
  },
];

function ProjectsSection() {
  return (
    <section className="rounded-xl border border-blue-900/60 bg-slate-900 p-6 shadow-lg">
      <div className="mb-5 border-b border-blue-900/50 pb-4">
        <h3 className="text-xl font-bold text-white">Featured Projects</h3>
        <p className="mt-1 text-xs text-blue-300">
          Live platforms, full-stack applications, and AI projects I built or
          contributed to.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {FEATURED_PROJECTS.map((project, idx) => (
          <div
            key={idx}
            className={`flex flex-col justify-between rounded-xl border border-blue-800/70 bg-slate-950/80 p-5 ${
              project.businessOverview ? "md:col-span-2" : ""
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-bold text-white">
                  {project.name}
                </h4>
                <span className="rounded-xl bg-blue-900/70 px-3 py-1 text-xs font-medium text-blue-200">
                  {project.tag}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-blue-100/90">
                {project.summary}
              </p>

              {project.businessOverview && (
                <div className="mt-4 rounded-xl border border-blue-900/60 bg-slate-900/90 p-4">
                  <h5 className="mb-2.5 text-sm font-semibold text-blue-300">
                    Grades Buddy — Business Overview (WordPress)
                  </h5>
                  <ul className="space-y-1.5 text-xs text-blue-100/90">
                    {project.businessOverview.map((item, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        <strong className="text-white">{item.label}:</strong>{" "}
                        {item.value}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-4 pt-2">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
              >
                Visit Project →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
