import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection";
import AchievementsSection from "./components/AchievementsSection";
import ContactSection from "./components/ContactSection";
import ExperienceSection from "./components/ExperienceSection";
import FloatingChatWidget from "./components/FloatingChatWidget";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const CURRENT_YEAR = new Date().getFullYear();

const SECTION_IDS = [
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "achievements",
  "contact",
];

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [resume, setResume] = useState(null);

  // Preload structured resume in background for the AI assistant
  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE_URL}/resume`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          setResume(data);
        }
      })
      .catch(() => {
        // Backend may be sleeping on free tier; /chat still works independently
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Track active section in sticky navbar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-zinc-100">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-zinc-800/80 py-6 text-center text-xs text-zinc-500">
        <p>
          &copy; {CURRENT_YEAR} Aman Kumar &bull; Built with React,
          Tailwind CSS, FastAPI &amp; Groq AI
        </p>
      </footer>

      <FloatingChatWidget apiBaseUrl={API_BASE_URL} resume={resume} />
    </div>
  );
}

export default App;
