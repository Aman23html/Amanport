export const PROFILE = {
  name: "Aman Kumar",
  initials: "AK",
  title: "Software Development Engineer | Full Stack Developer | Generative AI Enthusiast",
  heroHeadline:
    "Building scalable web applications, reliable backend systems, and intelligent AI-powered products.",
  heroDescription:
    "I am an Electronics and Communication Engineering undergraduate at BIT Sindri with hands-on experience in full-stack development, backend engineering, REST APIs, database-driven applications, and Generative AI integrations. I enjoy transforming practical problems into useful software products.",
  email: "aman.atka2345@gmail.com",
  github: "https://github.com/Aman23html",
  linkedin: "https://linkedin.com/in/aman-kumar-bits",
  resumePath: "/Aman_Kumar_Resume.pdf",
};

export const EXPERIENCES = [
  {
    role: "Full Stack Developer Intern",
    company: "Codepedia Solutions",
    duration: "May 2026 – July 2026",
    type: "Internship",
    website: "https://www.codepediasolutions.com/",
    responsibilities: [
      "Developed responsive web applications and an Employee Management System using React.js, Next.js, and Tailwind CSS.",
      "Implemented role-based access, attendance tracking, and dashboard functionality.",
      "Improved website SEO through keyword research, metadata optimization, and content improvements.",
      "Contributed to a 10% improvement in SEO performance.",
    ],
    stack: ["React.js", "Next.js", "Tailwind CSS", "MERN Stack", "SEO"],
  },
  {
    role: "Full Stack Developer",
    company: "Project-Based Experience",
    duration: "2025 – 2026",
    type: "Production & Client Projects",
    responsibilities: [
      "Developed responsive web platforms for Kanya Jagriti Foundation and Seva Patra Foundation.",
      "Integrated Razorpay payment workflows and developed an administrative dashboard for activity management.",
      "Integrated Cloudinary and lazy loading for improved image delivery.",
      "Developed a centralized GradeMasters dashboard with payment management and QR code generation, improving operational efficiency by 40%.",
    ],
    stack: ["React.js", "Node.js", "Razorpay", "Cloudinary", "WordPress"],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "finance-tracker",
    name: "Finance Tracker",
    category: "Full-Stack Web Application",
    featured: true,
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Recharts", "Excel"],
    description:
      "A full-stack finance management application that helps users manage income, expenses, and financial activities through a centralized dashboard.",
    features: [
      "JWT-based authentication",
      "User-specific financial records",
      "Income and expense management",
      "REST API integration",
      "Financial analytics and visualizations",
      "Excel export",
    ],
    github: "https://github.com/Aman23html",
    live: "https://finoraex.netlify.app/",
  },
  {
    id: "hireme-ai",
    name: "HireMe AI – Personal Portfolio Assistant",
    category: "AI & Full-Stack Product",
    featured: true,
    stack: ["React", "Tailwind CSS", "FastAPI", "Groq LLM", "Pydantic", "README RAG"],
    description:
      "An AI-powered portfolio assistant that processes resume documents and README knowledge to generate structured, grounded responses to HR interview questions.",
    features: [
      "PDF resume extraction & README.md RAG retrieval",
      "Structured profile validation using Pydantic",
      "Groq LLM integration with anti-hallucination prompting",
      "Context-aware conversational question answering",
      "Dynamic Markdown-based profile rendering",
      "In-memory caching & automatic hash-based sync",
    ],
    github: "https://github.com/Aman23html",
    live: "https://amanres.vercel.app",
  },
];

export const OTHER_PROJECTS = [
  {
    id: "kanya-jagriti",
    name: "Kanya Jagriti Foundation",
    category: "Live NGO Platform",
    stack: ["React.js", "Tailwind CSS", "Responsive Design"],
    description:
      "Responsive web platform for Kanya Jagriti Foundation with donation workflows and production UI optimizations.",
    features: [
      "Responsive multi-device layout",
      "Donation workflow integration",
      "Production performance improvements",
    ],
    live: "https://kanyajagriti.org/",
    github: null,
  },
  {
    id: "seva-patra",
    name: "Seva Patra Foundation",
    category: "NGO Platform & Admin Dashboard",
    stack: ["React.js", "Node.js", "Razorpay", "Cloudinary"],
    description:
      "Web platform featuring Razorpay payment workflows, Cloudinary image optimization, and an admin dashboard for publishing daily activity updates.",
    features: [
      "Razorpay payment integration",
      "Admin dashboard for daily activity management",
      "Cloudinary media delivery & lazy loading",
    ],
    live: null,
    github: null,
  },
  {
    id: "grademasters",
    name: "GradeMasters Dashboard",
    category: "EdTech Operations & Marketplace",
    stack: ["WordPress", "Web Dashboard", "Payments", "QR Code Generation"],
    description:
      "Centralized dashboard automating spreadsheet-based operations with payment management and QR code generation, improving operational efficiency by 40%.",
    features: [
      "Centralized operations dashboard replacing spreadsheets",
      "Integrated payment management & QR code generation",
      "EdTech expert marketplace connecting students & specialists",
    ],
    live: "https://gradesbuddy.com/",
    github: null,
  },
  {
    id: "ems-codepedia",
    name: "Employee Management System",
    category: "Enterprise Web Dashboard",
    stack: ["React.js", "Next.js", "Tailwind CSS", "MERN"],
    description:
      "Built during internship at Codepedia Solutions with role-based access control, attendance tracking, and internal employee management workflows.",
    features: [
      "Role-based access control",
      "Attendance tracking & reporting",
      "Responsive React / Next.js dashboard",
    ],
    live: "https://www.codepediasolutions.com/",
    github: null,
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    skills: ["C++", "JavaScript", "TypeScript", "Python"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT"],
  },
  {
    title: "Databases",
    skills: ["MongoDB"],
  },
  {
    title: "AI & Generative AI",
    skills: ["Groq API", "LLM Integration", "Pydantic", "RAG Fundamentals"],
  },
  {
    title: "Tools & Integrations",
    skills: ["Git", "GitHub", "Razorpay", "Cloudinary", "Vercel"],
  },
  {
    title: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Smart India Hackathon",
    badge: "College Round Finalist",
    detail: "Selected as a College Round Finalist in Smart India Hackathon (SIH) at BIT Sindri.",
  },
  {
    title: "UXathon — HNCC, BIT Sindri",
    badge: "2nd Rank",
    detail: "Secured 2nd Rank in UXathon organized by the Hackathon & Coding Club (HNCC), BIT Sindri.",
  },
  {
    title: "Hack & Forge — BIT Mesra",
    badge: "Hackathon",
    detail: "Participated in Hack & Forge at BIT Mesra, collaborating on rapid full-stack product prototyping.",
  },
  {
    title: "Meta Backend Development Certificate",
    badge: "Certification",
    detail: "Completed Meta's Backend Development specialization covering APIs, databases, and server architecture.",
  },
  {
    title: "FFE Mentoring Experience",
    badge: "Mentorship",
    detail: "Foundation for Excellence (FFE) mentoring experience supporting academic and career growth.",
  },
];

export const EDUCATION = {
  institution: "Birsa Institute of Technology, Sindri",
  degree: "B.Tech – Electronics & Communication Engineering",
  period: "2023 – 2027",
  cgpa: "8.70 / 10",
};
