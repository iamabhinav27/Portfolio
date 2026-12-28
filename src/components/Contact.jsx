import React from "react";
import { SOCIAL_LINKS } from "../data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Contact() {
  return (
    <section
      id="contact"
      className="fade-section border-t py-20 md:py-24 px-6 md:px-12"
      style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}
    >
      <div
        className="max-w-7xl mx-auto section-shell rounded-3xl p-8 sm:p-12 border flex flex-col md:flex-row md:items-center justify-between gap-8"
        style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div className="max-w-xl">
          <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
            08 · CONTACT
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-3" style={{ color: "var(--text-primary)" }}>
            Let&apos;s build something together.
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Open to internships, research collaborations, hackathons, and interesting software engineering projects.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-solid px-6 py-3 rounded-full font-display font-semibold text-sm inline-flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <GitHubIcon />
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-outline px-6 py-3 rounded-full border font-display font-semibold text-sm inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.email}
            className="btn-pill-outline px-6 py-3 rounded-full border font-display font-semibold text-sm inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <MailIcon />
            Email
          </a>
        </div>
      </div>
    </section>
  );
}

