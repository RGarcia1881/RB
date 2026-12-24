import { useEffect, useRef, useState } from "react";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { SplashScreen } from "../components/layout/SplashScreen";
import { ScrollToTop } from "../components/ui/ScrollToTop";
import { AboutSection } from "../features/about/AboutSection";
import { ContactSection } from "../features/contact/ContactSection";
import { HeroSection } from "../features/hero/HeroSection";
import { ProjectsSection } from "../features/projects/ProjectsSection";
import { ResumeSection } from "../features/resume/ResumeSection";
import { ServicesSection } from "../features/services/ServicesSection";
import { useLanguage } from "../hooks/useLanguage";
import { AppProviders } from "./providers/AppProviders";

function PortfolioShell() {
  const { language } = useLanguage();
  const [showSplash, setShowSplash] = useState(true);
  const [fadeOutSplash, setFadeOutSplash] = useState(false);
  const [isSwitchingLang, setIsSwitchingLang] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFadeOutSplash(true), 1500);
    const hideTimer = window.setTimeout(() => setShowSplash(false), 1950);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setIsSwitchingLang(true);
    const timer = window.setTimeout(() => setIsSwitchingLang(false), 220);
    return () => window.clearTimeout(timer);
  }, [language]);

  return (
    <div className="min-h-screen bg-surface text-primary transition-colors duration-300">
      {showSplash && <SplashScreen fadeOut={fadeOutSplash} />}

      <Navbar />

      <main
        className={`transition-opacity duration-300 ease-in-out ${
          isSwitchingLang ? "opacity-0" : "opacity-100"
        }`}
      >
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ResumeSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export function App() {
  return (
    <AppProviders>
      <PortfolioShell />
    </AppProviders>
  );
}

export default App;
