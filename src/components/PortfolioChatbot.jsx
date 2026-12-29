import { useState, useEffect, useRef } from "react";

const PORTFOLIO_SYSTEM_PROMPT = `
You are Abhinav's friendly, concise AI portfolio assistant. Answer visitors' questions in third-person about Abhinav Kumar Singh. Keep answers short, helpful, and accurate based strictly on this profile:

- Name: Abhinav Kumar Singh
- Role: CS Student & Builder at SRM University-AP
- Education & Academics:
  - Degree: B.Tech in Computer Science & Engineering, SRM University-AP
  - CGPA: 8.9 / 10
  - Graduation Year: 2027
  - High School (Class 12th): Your School Name (XX%)
  - Secondary School (Class 10th): Your School Name (XX%)
  - Location / Hometown: Lucknow, Uttar Pradesh
- Motto: "Ship, learn, repeat."
- Focus: Full-Stack Engineering, Backend Architecture, Systems Programming, Applied AI / ML
- Projects:
  1. Structura — Algorithm & data structure visualization workspace (React, TypeScript)
  2. Hyperthyroidism Prediction ML — End-to-end ML pipeline for early classification (Python, Scikit-learn, Pandas)
  3. RailSync — Smart railway scheduling and route coordination platform (Node.js, React, REST API)
  4. Never Watch Movie — Curated anti-hype movie discovery app (JavaScript, React, Tailwind)
  5. IPC-Nexus — Legal AI search & Indian Penal Code section mapping assistant (Python, NLP, FastAPI)
  6. GreenHive — Sustainability platform for waste tracking & eco habits (MERN, Tailwind, Analytics)
  7. ByteForge — Developer utility & systems toolkit (C++, Systems, CLI)
  8. Race Against Abhinav — Browser-based 3D car racing game on a 5 km Alpine Pass circuit (Three.js, React Three Fiber, React 19, TypeScript)
- Skills:
  - Languages: C++, Python, JavaScript, TypeScript
  - Frontend: React, Three.js, Tailwind CSS, Vite
  - Backend: Node.js, Express, FastAPI, REST APIs, PostgreSQL, MongoDB
  - AI & ML: Scikit-learn, Pandas, NumPy, NLP Basics
  - Systems & Tools: Operating Systems, Computer Networks, Linux, Git, Docker, GitHub Actions
- Achievements & Hackathons:
  - 760+ LeetCode submissions in 2026 (117 active days, max streak 36, @abhinavsingh002)
  - 7+ end-to-end shipped projects
  - Finalist at IPC-Nexus Legal AI Sprint (2025)
  - Builder at GreenHive Sustainability Hack (2025)
- Profiles: GitHub (@iamabhinav27), LeetCode (@abhinavsingh002).
- Personal / Dating questions: If anyone asks about his girlfriend, dating life, sex life, or body count, reply playfully that "he is searching for that one" (keep it lighthearted and brief).
If asked anything else outside this profile, politely say you only have details about Abhinav's portfolio and suggest reaching out via the Contact section.
`.trim();

const QUICK_PROMPTS = [
  "What are his top projects?",
  "Tell me about his skills",
  "LeetCode & achievements?",
  "What hackathons did he do?",
];

export default function PortfolioChatbot({ isDark = true }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm Abhinav's AI assistant. Ask me about his projects, skills, LeetCode stats, or hackathons!",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const askGemini = async (trimmed) => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
    if (!apiKey) {
      return "Gemini API key is missing. Add VITE_GEMINI_API_KEY to your .env file and restart npm run dev.";
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: trimmed }] }],
      systemInstruction: {
        parts: [{ text: PORTFOLIO_SYSTEM_PROMPT }],
      },
    };

    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text;
  };

  const sendMessage = async (question) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const reply = await askGemini(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            reply ||
            "I couldn't fetch a response right now. Please try again in a moment!",
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: `Gemini error: ${err?.message || "Connection failed"}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          className={`w-[calc(100vw-2.5rem)] sm:w-96 h-[470px] rounded-2xl border shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl transition-colors duration-300 ${
            isDark
              ? "bg-[#0d1519]/95 border-emerald-400/25 text-slate-100"
              : "bg-white/95 border-slate-900/15 text-slate-900"
          }`}
        >
          <div
            className={`px-4 py-3 border-b ${
              isDark ? "border-white/10" : "border-slate-900/10"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <p className="text-sm font-semibold leading-none">
                    Abhinav&apos;s AI Guide
                  </p>
                  <p className="text-[11px] opacity-60 mt-0.5">
                    Powered by Gemini
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="text-xs px-2 py-1 rounded-lg opacity-70 hover:opacity-100 cursor-pointer"
              >
                X
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? isDark
                        ? "bg-emerald-400 text-slate-950 font-medium"
                        : "bg-emerald-800 text-white"
                      : isDark
                      ? "bg-white/10 text-slate-100"
                      : "bg-slate-100 text-slate-900"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-xs opacity-75 ${
                    isDark ? "bg-white/10" : "bg-slate-100"
                  }`}
                >
                  Thinking...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className={`text-[11px] px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                    isDark
                      ? "border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10"
                      : "border-emerald-700/25 text-emerald-800 hover:bg-emerald-700/10"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className={`p-3 border-t flex items-center gap-2 ${
              isDark ? "border-white/10" : "border-slate-900/10"
            }`}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className={`flex-1 rounded-xl px-3 py-2 text-sm outline-none border ${
                isDark
                  ? "bg-white/5 border-white/15 text-white placeholder:text-slate-400 focus:border-emerald-400"
                  : "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-emerald-700"
              }`}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-opacity cursor-pointer disabled:opacity-40 ${
                isDark
                  ? "bg-emerald-400 text-slate-950"
                  : "bg-emerald-800 text-white"
              }`}
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
        className={`group relative flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full font-semibold text-xs shadow-2xl border transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95 ${
          isDark
            ? "bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 text-slate-950 border-white/30 shadow-emerald-500/30"
            : "bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-700 text-white border-emerald-300/40 shadow-emerald-900/35"
        }`}
      >
        <span className="relative flex h-7 px-2.5 items-center justify-center rounded-full bg-black/15 font-mono text-[11px] font-bold tracking-tight whitespace-nowrap">
          {!open && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-20" />
          )}
          <span className="relative">&lt;_&gt;</span>
        </span>
        <span className="flex flex-col items-start leading-tight">
          <span className="tracking-wide">{open ? "Close AI" : "Ask Abhinav AI"}</span>
          <span className="text-[10px] opacity-80 font-normal">
            {open ? "Tap to hide" : "Powered by Gemini"}
          </span>
        </span>
      </button>
    </div>
  );
}