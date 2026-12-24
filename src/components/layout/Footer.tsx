import { SITE_CONFIG } from "../../config/site";
import { useLanguage } from "../../hooks/useLanguage";
import { useTheme } from "../../hooks/useTheme";

export function Footer() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-subtle bg-surface transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <img
            src={isDark ? SITE_CONFIG.logos.dark : SITE_CONFIG.logos.light}
            alt={SITE_CONFIG.author}
            className="w-8 h-8 object-contain"
          />
          <div className="text-xs text-secondary font-abel tracking-wider">
            <p className="text-primary uppercase">
              © {year} {SITE_CONFIG.brandName}. {t.footer.rights}
            </p>
            <p className="mt-0.5">{t.footer.builtWith}</p>
          </div>
        </div>

        <div className="flex flex-col items-center sm:items-end gap-3">
          <p className="text-xs font-abel uppercase text-secondary tracking-[0.22em]">
            {t.footer.socialHeading}
          </p>
          <div className="flex items-center gap-3.5">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="w-10 h-10 rounded-full bg-surface-card border border-subtle text-secondary hover:text-white hover:bg-accent hover:border-accent hover:-translate-y-1 flex items-center justify-center text-xl transition-all duration-300 shadow-sm"
              >
                <i className={`bx ${social.icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
