import { useEffect, useState } from "react";
import AboutPage from "./components/AboutPage";
import HomePage from "./components/HomePage";
import Navbar from "./components/Navbar";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    fetch(`${API_BASE_URL}/resume`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.detail || "Failed to load resume.");
        }
        return data;
      })
      .then((data) => {
        if (!cancelled) {
          setResume(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err.message || "Could not connect to backend. Is FastAPI running?"
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {currentPage === "home" ? (
          <HomePage
            apiBaseUrl={API_BASE_URL}
            resume={resume}
            loading={loading}
            error={error}
            onOpenAbout={() => setCurrentPage("about")}
          />
        ) : (
          <AboutPage onBackHome={() => setCurrentPage("home")} />
        )}
      </main>
    </div>
  );
}

export default App;
