import { SITE_CONFIG } from "../../config/site";

interface SplashScreenProps {
  fadeOut: boolean;
}

export function SplashScreen({ fadeOut }: SplashScreenProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-[#0b0c10] text-white px-6 ${
        fadeOut ? "animate-fade-out" : ""
      }`}
    >
      <img
        src={SITE_CONFIG.logos.dark}
        alt={SITE_CONFIG.author}
        className="w-20 h-20 object-contain animate-fade-in"
      />
      <div className="w-48 sm:w-64 h-[2px] bg-white/15 overflow-hidden rounded-full">
        <div className="h-full w-full bg-accent animate-scale-x" />
      </div>
      <h1 className="text-2xl sm:text-3xl font-abel tracking-[0.35em] animate-fade-in stagger-1">
        {SITE_CONFIG.brandName}
      </h1>
    </div>
  );
}
