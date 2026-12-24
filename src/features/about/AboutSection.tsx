import { IMAGES } from "../../assets/images";
import { SectionContainer } from "../../components/ui/SectionContainer";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { SkillRing } from "../../components/ui/SkillRing";
import { SITE_CONFIG } from "../../config/site";
import { CORE_SKILLS, FAMILIAR_TECHNOLOGIES } from "../../data/portfolio";
import { useLanguage } from "../../hooks/useLanguage";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <SectionContainer id="about" className="bg-surface-elevated text-center">
      <div className="max-w-5xl mx-auto">
        {/* Profile Avatar */}
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 mx-auto mb-8">
          <div
            aria-hidden="true"
            className="absolute -inset-1 rounded-full bg-gradient-to-tr from-accent via-transparent to-primary opacity-70 animate-pulse-glow"
          />
          <img
            src={IMAGES.about}
            alt={SITE_CONFIG.author}
            loading="lazy"
            className="relative w-full h-full object-cover rounded-full border-4 border-surface-elevated transition-transform duration-500 hover:scale-105"
          />
        </div>

        <SectionHeader
          eyebrow={t.about.eyebrow}
          title={t.about.experienceTitle}
          className="mb-6 md:mb-8"
        />

        <p className="text-secondary font-abel max-w-2xl mx-auto mb-14 uppercase text-sm md:text-base leading-relaxed">
          {t.about.description}
        </p>

        {/* Core Technologies */}
        <h3 className="text-accent font-roboto text-xl md:text-2xl uppercase tracking-wide mb-8">
          {t.about.coreTech}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 justify-items-center mb-16">
          {CORE_SKILLS.map((skill, idx) => (
            <SkillRing
              key={skill.label}
              label={skill.label}
              percent={skill.percent}
              delayMs={idx * 80}
            />
          ))}
        </div>

        {/* Familiar Technologies */}
        <h3 className="text-accent font-roboto text-xl md:text-2xl uppercase tracking-wide mb-8">
          {t.about.familiarTech}
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4">
          {FAMILIAR_TECHNOLOGIES.map((tech) => (
            <div
              key={tech.name}
              className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-surface-card border border-subtle hover:border-accent/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <i
                className={`bx ${tech.icon} text-2xl sm:text-3xl text-primary group-hover:text-accent transition-colors`}
                aria-hidden="true"
              />
              <span className="text-xs sm:text-sm font-abel uppercase tracking-wider text-secondary group-hover:text-primary transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
