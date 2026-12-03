import { useEffect, useState } from "react";
import ProjectsSection from "./ProjectsSection";

// Parses Aboutme.md lines into simple, clean blocks for beginner-friendly rendering
function parseAboutMarkdown(rawText) {
  // Remove HTML comments like <!-- ... -->
  const cleaned = rawText.replace(/<!--[\s\S]*?-->/g, "");
  const lines = cleaned.split(/\r?\n/);

  return lines
    .map((line) => line.trim())
    .filter((line) => line !== "" && line !== "---");
}

function renderInlineText(text) {
  // Turn [label](url) and **bold** into clean JSX
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-blue-400 underline hover:text-blue-300"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="text-blue-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function AboutPage({ onBackHome }) {
  const [markdownText, setMarkdownText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLatestAboutMe = async () => {
    setLoading(true);
    setError("");
    try {
      // Cache-busting query + no-store ensures future edits to Aboutme.md always appear
      const response = await fetch(`/Aboutme.md?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error("Could not load Aboutme.md");
      }
      const text = await response.text();
      setMarkdownText(text);
    } catch (err) {
      setError(err.message || "Error loading Aboutme.md");
    } finally {
      setLoading(false);
    }
  };

  // Always fetch fresh Aboutme.md when opening the About page
  useEffect(() => {
    let cancelled = false;

    fetch(`/Aboutme.md?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load Aboutme.md");
        return res.text();
      })
      .then((text) => {
        if (!cancelled) {
          setMarkdownText(text);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "Error loading Aboutme.md");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const lines = parseAboutMarkdown(markdownText);

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="rounded-xl border border-blue-800 bg-slate-900 px-4 py-2 text-sm font-medium text-blue-200 transition hover:bg-blue-950"
        >
          ← Back to Home
        </button>

        <button
          type="button"
          onClick={fetchLatestAboutMe}
          disabled={loading}
          className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:bg-blue-900"
        >
          {loading ? "Refreshing..." : "Refresh Aboutme.md"}
        </button>
      </div>

      {/* Aboutme.md Content Card */}
      <section className="rounded-xl border border-blue-900/60 bg-slate-900 p-6 shadow-lg sm:p-8">
        {loading && (
          <p className="text-sm text-blue-300">Loading Aboutme.md...</p>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-800 bg-red-950/60 p-4 text-sm text-red-200">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-3">
            {lines.map((line, idx) => {
              if (line.startsWith("# ")) {
                return (
                  <h2 key={idx} className="text-3xl font-bold text-white">
                    {line.slice(2)}
                  </h2>
                );
              }
              if (line.startsWith("## ")) {
                return (
                  <h3
                    key={idx}
                    className="mt-6 border-b border-blue-900/60 pb-2 text-lg font-bold text-blue-300"
                  >
                    {line.slice(3)}
                  </h3>
                );
              }
              if (line.startsWith("- ")) {
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 pl-2 text-sm leading-relaxed text-blue-100/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xl bg-blue-400" />
                    <span>{renderInlineText(line.slice(2))}</span>
                  </div>
                );
              }
              return (
                <p key={idx} className="text-sm leading-relaxed text-blue-100/90">
                  {renderInlineText(line)}
                </p>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Projects with Links */}
      <ProjectsSection />
    </div>
  );
}

export default AboutPage;
