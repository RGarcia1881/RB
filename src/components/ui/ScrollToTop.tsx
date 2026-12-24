import { useLanguage } from "../../hooks/useLanguage";
import { useScrollProgress } from "../../hooks/useScrollProgress";

export function ScrollToTop() {
  const { isScrolled } = useScrollProgress();
  const { t } = useLanguage();

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={t.footer.backToTop}
      title={t.footer.backToTop}
      className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-surface-card border border-subtle text-primary shadow-lg flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent hover:-translate-y-1 transition-all duration-300 cursor-pointer ${
        isScrolled
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <i className="bx bx-chevron-up text-2xl" aria-hidden="true" />
    </button>
  );
}
