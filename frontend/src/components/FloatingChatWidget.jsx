import { useEffect, useRef, useState } from "react";
import FormattedAnswer from "./FormattedAnswer";
import { CloseIcon, SparklesIcon } from "./Icons";

const SUGGESTED_QUESTIONS = [
  "Tell me about Aman.",
  "What projects has he developed?",
  "Explain his experience at Codepedia Solutions.",
  "What is his experience with Generative AI?",
  "What technologies does he work with?",
];

function FloatingChatWidget({ apiBaseUrl, resume }) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm **Ask Aman AI**. Ask me anything about Aman's skills, projects, Codepedia Solutions internship, or Generative AI experience.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

  const sendMessage = async (rawText) => {
    const cleanQuestion = rawText.trim();
    if (!cleanQuestion || loading) return;

    setError("");
    setQuestion("");

    const historyPayload = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.text,
    }));

    setMessages((prev) => [...prev, { role: "user", text: cleanQuestion }]);
    setLoading(true);

    try {
      const response = await fetch(`${apiBaseUrl}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: cleanQuestion,
          resume: resume,
          history: historyPayload,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Failed to get response.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.answer },
      ]);
    } catch (err) {
      setError(
        err.message || "Unable to connect to the AI backend right now."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(question);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Floating Chat Window */}
      <div
        className={`mb-3 w-[calc(100vw-2.5rem)] max-w-md origin-bottom-right overflow-hidden rounded-2xl border border-zinc-800 bg-[#111116] shadow-2xl transition-all duration-200 ${
          isOpen
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none hidden scale-95 opacity-0"
        }`}
        role="dialog"
        aria-label="Ask Aman AI chat window"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 bg-[#0d0d12] px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 ring-1 ring-blue-500/30">
              <SparklesIcon className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-white">Ask Aman AI</h3>
              <p className="text-[11px] text-zinc-400">
                AI-powered portfolio assistant
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
            aria-label="Minimize chat"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 space-y-3 overflow-y-auto p-4 sm:h-96">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[88%] rounded-xl px-3.5 py-2.5 ${
                  msg.role === "user"
                    ? "bg-blue-600 text-xs text-white sm:text-sm"
                    : "border border-zinc-800 bg-zinc-900/90"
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

          {/* Suggested Questions (shown initially) */}
          {messages.length <= 1 && (
            <div className="space-y-2 pt-1">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Suggested Questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_QUESTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => sendMessage(item)}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1.5 text-left text-[11px] text-zinc-300 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-white"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs text-zinc-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                <span>Searching portfolio &amp; thinking...</span>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-900/70 bg-red-950/50 px-3 py-2 text-xs text-red-300">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-zinc-800 bg-[#0d0d12] p-3"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about projects, skills, or experience..."
            className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-blue-500 sm:text-sm"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
          >
            Send
          </button>
        </form>
      </div>

      {/* Floating Circular Toggle Button with Tooltip */}
      <div className="group relative flex items-center">
        {!isOpen && (
          <span className="pointer-events-none mr-3 hidden rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 opacity-0 shadow-lg transition group-hover:opacity-100 sm:inline-block">
            Ask my AI Assistant
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-400/40 bg-blue-600 text-white shadow-xl shadow-blue-950/50 transition hover:scale-105 hover:bg-blue-500 focus:outline-none"
          aria-label="Ask my AI Assistant"
          title="Ask my AI Assistant"
        >
          {isOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <SparklesIcon className="h-6 w-6" />
          )}
        </button>
      </div>
    </div>
  );
}

export default FloatingChatWidget;
