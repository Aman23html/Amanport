import { useState } from "react";
import FormattedAnswer from "./FormattedAnswer";

const SUGGESTED_QUESTIONS = [
  "Give a point-wise summary of Aman's profile.",
  "What are Aman's key technical skills?",
  "Explain Aman's internship experience and projects in points.",
];

function AskAboutMe({ apiBaseUrl, resume }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async (rawText) => {
    const cleanQuestion = rawText.trim();
    if (!cleanQuestion || loading) return;

    setError("");
    setQuestion("");
    setMessages((prev) => [...prev, { role: "user", text: cleanQuestion }]);
    setLoading(true);

    // Ask the backend AI to reply in clear point-wise structure
    const formattedPrompt = `${cleanQuestion}\n\nPlease reply in a clean, point-wise format using bullet points and short clear explanations.`;

    try {
      const response = await fetch(`${apiBaseUrl}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: formattedPrompt,
          resume: resume,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Failed to get answer.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.answer },
      ]);
    } catch (err) {
      setError(err.message || "Could not reach backend chat endpoint.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleAsk(question);
  };

  return (
    <section className="rounded-xl border border-blue-900/60 bg-slate-900 p-6 shadow-lg">
      <div className="border-b border-blue-900/50 pb-4">
        <h3 className="text-xl font-bold text-white">Ask About Me</h3>
        <p className="mt-1 text-xs text-blue-300">
          AI Assistant powered by my backend resume &amp; skills — responses are
          formatted point-wise.
        </p>
      </div>

      {/* Chat Messages Area */}
      <div className="my-4 max-h-[420px] min-h-[260px] space-y-4 overflow-y-auto pr-1">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-xs font-medium text-blue-300">
              Quick questions you can try:
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {SUGGESTED_QUESTIONS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAsk(item)}
                  className="rounded-xl border border-blue-800/70 bg-slate-950/70 px-3.5 py-2.5 text-left text-xs text-blue-200 transition hover:border-blue-500 hover:bg-blue-950/70"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[90%] rounded-xl px-4 py-3 ${
                msg.role === "user"
                  ? "bg-blue-600 text-sm text-white"
                  : "border border-blue-800/70 bg-slate-950/90"
              }`}
            >
              {msg.role === "user" ? (
                <p>{msg.text}</p>
              ) : (
                <FormattedAnswer text={msg.text} />
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="rounded-xl border border-blue-800/60 bg-slate-950 px-4 py-2.5 text-xs text-blue-300">
              Thinking in point-wise format...
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-800/70 bg-red-950/70 px-4 py-2.5 text-xs text-red-200">
            {error}
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 border-t border-blue-900/50 pt-4">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about my skills, experience, or projects..."
          className="flex-1 rounded-xl border border-blue-800 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-blue-400/60 outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-blue-900 disabled:text-blue-400"
        >
          Ask
        </button>
      </form>
    </section>
  );
}

export default AskAboutMe;
