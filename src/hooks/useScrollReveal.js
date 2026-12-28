import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    const fadeSections = document.querySelectorAll(".fade-section");

    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      fadeSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < vh * 1.05 && rect.bottom > -100) {
          sec.classList.add("visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01 }
    );

    fadeSections.forEach((sec) => observer.observe(sec));
    revealVisible();

    // Safety fallback so no section is ever stuck invisible
    const fallbackTimer = setTimeout(() => {
      fadeSections.forEach((sec) => sec.classList.add("visible"));
    }, 800);

    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("resize", revealVisible, { passive: true });

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
      window.removeEventListener("scroll", revealVisible);
      window.removeEventListener("resize", revealVisible);
    };
  }, []);
}
