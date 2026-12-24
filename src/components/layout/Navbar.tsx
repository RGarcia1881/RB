import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "../../config/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useLanguage } from "../../hooks/useLanguage";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { useTheme } from "../../hooks/useTheme";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const activeSection = useActiveSection(SITE_CONFIG.sectionIds);
  const { progress, isScrolled } = useScrollProgress();
  const { toggleLanguage, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const logoSrc = isDark ? SITE_CONFIG.logos.dark : SITE_CONFIG.logos.light;

  return (
    <header
      ref={menuRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-surface/85 backdrop-blur-md shadow-sm border-b border-subtle py-3"
          : "bg-surface/60 backdrop-blur-sm py-4"
      }`}
    >
      {/* Top reading progress bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-accent transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />

      <nav className="max-w-screen-xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label={SITE_CONFIG.author}
        >
          <img
            src={logoSrc}
            alt={SITE_CONFIG.author}
            className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="hidden sm:inline font-abel text-sm tracking-[0.22em] text-primary">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7 font-abel text-sm uppercase tracking-wider">
          {SITE_CONFIG.sectionIds.map((id) => {
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive
                      ? "text-accent"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  {t.nav[id]}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] w-full bg-accent rounded-full transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Controls (Theme + Language + Mobile menu trigger) */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.themeToggle.toLight : t.themeToggle.toDark}
            title={isDark ? t.themeToggle.toLight : t.themeToggle.toDark}
            className="w-9 h-9 rounded-lg border border-subtle bg-surface-card text-primary hover:border-accent hover:text-accent flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <i
              className={`bx ${isDark ? "bx-sun" : "bx-moon"} text-lg`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            className="px-2.5 py-1.5 rounded-lg border border-subtle bg-surface-card font-abel uppercase text-xs tracking-wider text-secondary hover:text-primary hover:border-accent transition-all duration-200 cursor-pointer"
          >
            {t.languageSwitch}
          </button>

          <button
            type="button"
            className="md:hidden w-9 h-9 rounded-lg border border-subtle bg-surface-card text-primary flex items-center justify-center cursor-pointer"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            <i
              className={`bx ${isOpen ? "bx-x" : "bx-menu"} text-2xl`}
              aria-hidden="true"
            />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 mt-2 rounded-2xl bg-surface-card/95 backdrop-blur-md border border-subtle shadow-xl p-4 animate-slide-down">
          <ul className="flex flex-col gap-1 font-abel text-sm uppercase tracking-wider">
            {SITE_CONFIG.sectionIds.map((id) => {
              const isActive = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
                      isActive
                        ? "bg-accent/10 text-accent font-medium"
                        : "text-secondary hover:bg-surface-elevated hover:text-primary"
                    }`}
                  >
                    <span>{t.nav[id]}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
