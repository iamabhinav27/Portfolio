import React from "react";
import { SOCIAL_LINKS } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t py-8 px-6 md:px-12" style={{ borderColor: "var(--border-card)", backgroundColor: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-display font-bold tracking-tight text-sm" style={{ color: "var(--text-primary)" }}>
          Abhinav<span style={{ color: "var(--accent)" }}>.</span>
        </div>
        <p className="text-xs font-mono-label" style={{ color: "var(--text-secondary)" }}>
          © 2026 Abhinav · Developer Portfolio
        </p>
        <div className="flex items-center gap-5 text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
          <a href={SOCIAL_LINKS.leetcode} target="_blank" rel="noopener noreferrer" className="hover:underline">LeetCode</a>
          <a href={SOCIAL_LINKS.email} className="hover:underline">Email</a>
          <a href="#top" className="hover:underline">Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
