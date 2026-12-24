import { SITE_CONFIG } from "../../config/site";
import { useLanguage } from "../../hooks/useLanguage";
import { useTheme } from "../../hooks/useTheme";

export function HeroSection() {
  const { t } = useLanguage();
  const { isDark } = useTheme();

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row overflow-hidden bg-surface pt-16 md:pt-0 transition-colors duration-300"
    >
      {/* Left photo with responsive gradient mask */}
      <div className="relative w-full md:w-1/2 h-[42vh] sm:h-[50vh] md:h-screen shrink-0">
        <img
          src="/Home.jpg"
          alt={SITE_CONFIG.author}
          className="w-full h-full object-cover object-top md:object-left hero-image-mask"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent dark:from-black/45 dark:to-black/15 pointer-events-none"
        />
        {/* Extra desktop right-edge blend into surface background */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-0 w-2/5 bg-gradient-to-r from-transparent via-surface/45 to-surface pointer-events-none"
        />
      </div>

      {/* Right content column */}
      <div className="relative w-full md:w-1/2 flex-1 flex flex-col justify-center items-center text-center px-6 py-12 md:py-0 bg-dot-pattern">
        <div className="relative z-10 flex flex-col items-center max-w-lg">
          <p className="text-secondary text-sm sm:text-base font-abel tracking-[0.3em] uppercase mb-2 animate-fade-in">
            {t.hero.greeting}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-roboto font-semibold text-accent tracking-tight animate-fade-in stagger-1">
            {SITE_CONFIG.brandName}
          </h1>

          <div className="my-4 h-[2px] w-16 bg-accent/70 rounded-full animate-fade-in stagger-2" />

          <p className="text-secondary text-sm sm:text-base md:text-lg tracking-[0.18em] font-abel uppercase mb-7 animate-fade-in stagger-2">
            {t.hero.profession}
          </p>

          <img
            src={isDark ? SITE_CONFIG.logos.dark : SITE_CONFIG.logos.light}
            alt="RB Logo"
            className="w-14 h-14 object-contain mb-8 animate-float"
          />

          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in stagger-3">
            <a
              href="#work"
              className="px-7 py-3 rounded-full bg-accent text-white font-abel text-sm uppercase tracking-[0.2em] hover:bg-accent-hover shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-strong text-primary font-abel text-sm uppercase tracking-[0.2em] hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all duration-300 bg-surface/70 backdrop-blur-sm"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Scroll down indicator */}
        <a
          href="#about"
          aria-label={t.hero.scrollDown}
          className="hidden md:flex flex-col items-center gap-1 absolute bottom-8 text-secondary hover:text-accent transition-colors animate-bounce-subtle"
        >
          <span className="text-[11px] font-abel uppercase tracking-[0.25em]">
            {t.hero.scrollDown}
          </span>
          <i className="bx bx-chevrons-down text-xl" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
