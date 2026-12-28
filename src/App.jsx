import PortfolioChatbot from "./components/PortfolioChatbot";
import React, { useEffect, useState } from "react";
import MatrixRain from "./components/MatrixRain";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import CodingProfiles from "./components/CodingProfiles";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Hackathons from "./components/Hackathons";
import Contact from "./components/Contact";
import TryGame from "./components/TryGame";
import RaceGameModal from "./components/RaceGameModal";
import Footer from "./components/Footer";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [raceOpen, setRaceOpen] = useState(false);
  const [rainEnabled, setRainEnabled] = useState(true);

  useScrollReveal();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <>
      <MatrixRain enabled={rainEnabled} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenRace={() => setRaceOpen(true)} />
      <main>
        <Hero />
        <About />
        <Projects />
        <CodingProfiles />
        <Skills />
        <Achievements />
        <Hackathons />
        <Contact />
        <TryGame onOpenRace={() => setRaceOpen(true)} />
      </main>
      <Footer />
      <RaceGameModal isOpen={raceOpen} theme={theme} onClose={() => setRaceOpen(false)} />
      <button
        type="button"
        className="rain-toggle-btn"
        onClick={() => setRainEnabled((prev) => !prev)}
      >
        {rainEnabled ? "Rain: ON" : "Rain: OFF"}
      </button>
          <PortfolioChatbot isDark={theme === "dark"} />
    </>
  );
}