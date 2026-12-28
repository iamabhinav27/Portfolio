import React, { useEffect, useRef, useState } from "react";
import { CODE_TABS } from "../data/profile";

export default function CodeCard() {
  const [activeTab, setActiveTab] = useState("profile");
  const [copied, setCopied] = useState(false);
  const codeContainerRef = useRef(null);
  const indicatorRef = useRef(null);
  const tabRefs = useRef({});
  const runIdRef = useRef(0);
  const timerRef = useRef(null);

  const updateIndicator = (tab = activeTab) => {
    const btn = tabRefs.current[tab];
    const ind = indicatorRef.current;
    if (!btn || !ind) return;
    ind.style.width = `${btn.offsetWidth}px`;
    ind.style.transform = `translateX(${btn.offsetLeft - 3}px)`;
  };

  const startTypewriter = (tabName) => {
    const container = codeContainerRef.current;
    if (!container) return;

    runIdRef.current += 1;
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const myRunId = runIdRef.current;
    container.innerHTML = "";

    const cursorEl = document.createElement("span");
    cursorEl.className = "typing-cursor";

    const lineNodes = CODE_TABS[tabName].map((tokens, i) => {
      const lineDiv = document.createElement("div");
      lineDiv.className = "code-line";
      const numSpan = document.createElement("span");
      numSpan.className = "line-num";
      numSpan.textContent = i + 1;
      const contentSpan = document.createElement("span");
      contentSpan.className = "line-content";
      lineDiv.appendChild(numSpan);
      lineDiv.appendChild(contentSpan);
      container.appendChild(lineDiv);
      return { tokens, numSpan, contentSpan };
    });

    let lineIdx = 0;
    let tokIdx = 0;
    let charIdx = 0;
    let currentSpan = null;

    lineNodes[0].numSpan.classList.add("visible");
    lineNodes[0].contentSpan.appendChild(cursorEl);

    const step = () => {
      if (myRunId !== runIdRef.current) return;
      if (lineIdx >= lineNodes.length) {
        cursorEl.classList.add("blink");
        return;
      }
      const cur = lineNodes[lineIdx];
      if (tokIdx >= cur.tokens.length) {
        lineIdx++;
        tokIdx = 0;
        charIdx = 0;
        currentSpan = null;
        if (lineIdx < lineNodes.length) {
          lineNodes[lineIdx].numSpan.classList.add("visible");
          lineNodes[lineIdx].contentSpan.appendChild(cursorEl);
          timerRef.current = setTimeout(step, 95);
        } else {
          cursorEl.classList.add("blink");
        }
        return;
      }
      const tok = cur.tokens[tokIdx];
      if (charIdx === 0) {
        currentSpan = document.createElement("span");
        currentSpan.className = `tok-${tok.type}`;
        cur.contentSpan.insertBefore(currentSpan, cursorEl);
      }
      currentSpan.textContent += tok.text[charIdx++];
      if (charIdx >= tok.text.length) {
        tokIdx++;
        charIdx = 0;
        currentSpan = null;
      }
      timerRef.current = setTimeout(step, 20 + Math.random() * 10);
    };

    timerRef.current = setTimeout(step, 120);
  };

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      updateIndicator(activeTab);
      startTypewriter(activeTab);
    });
    const onResize = () => updateIndicator(activeTab);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeTab]);

  const handleCopy = () => {
    const text = CODE_TABS[activeTab].map((l) => l.map((t) => t.text).join("")).join("\n");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="lg:col-span-6 flex flex-col">
      <div className="abhinav-code-card" role="region" aria-label="Developer profile code card">
        <div className="ac-header">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
              <span className="mac-dot" style={{ backgroundColor: "#ff5f56" }} title="Close" />
              <span className="mac-dot" style={{ backgroundColor: "#ffbd2e" }} title="Minimize" />
              <span className="mac-dot" style={{ backgroundColor: "#27c93f" }} title="Expand" />
            </div>
            <span className="ac-filename">about_abhinav.js</span>
          </div>

          <div className="tab-group" role="tablist" aria-label="Code card sections">
            <div className="tab-indicator" ref={indicatorRef} aria-hidden="true" />
            {["profile", "stack"].map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                ref={(el) => (tabRefs.current[tab] = el)}
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="code-body" ref={codeContainerRef} aria-live="polite" />
      </div>

      <div className="abhinav-code-toolbar" aria-label="Animation controls">
        <button type="button" className="toolbar-btn" onClick={() => startTypewriter(activeTab)} title="Replay typing animation">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>Replay</span>
        </button>

        <button type="button" className="toolbar-btn" onClick={handleCopy} title="Copy code to clipboard">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
          <span>{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}
