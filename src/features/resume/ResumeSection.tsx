import { SectionContainer } from "../../components/ui/SectionContainer";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { useLanguage } from "../../hooks/useLanguage";

export function ResumeSection() {
  const { t } = useLanguage();

  return (
    <SectionContainer id="resume" className="bg-surface-elevated">
      <div className="max-w-5xl mx-auto">
        <SectionHeader eyebrow={t.resume.eyebrow} title={t.resume.title} />

        {/* Responsive Timeline */}
        <div className="relative">
          {/* Vertical line: left on mobile, centered on md+ */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-strong"
          />

          <div className="flex flex-col gap-10 md:gap-16">
            {t.resume.education.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.detail}
                  className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-8 pl-14 md:pl-0"
                >
                  {/* Mobile timeline dot */}
                  <span
                    aria-hidden="true"
                    className="md:hidden absolute left-[13px] top-6 w-4 h-4 rounded-full bg-accent ring-4 ring-surface-elevated"
                  />

                  {/* Left column (desktop) */}
                  <div
                    className={
                      isLeft
                        ? "md:text-right order-2 md:order-1"
                        : "hidden md:block md:order-1"
                    }
                  >
                    {isLeft && (
                      <article className="p-6 rounded-2xl bg-surface-card border border-subtle shadow-sm hover:border-accent/50 hover:shadow-md transition-all duration-300">
                        <span className="md:hidden inline-block mb-2 px-3 py-1 rounded-full text-[11px] font-abel uppercase tracking-wider bg-accent/10 text-accent">
                          {item.period}
                        </span>
                        <h3 className="text-sm sm:text-base font-roboto font-medium uppercase text-primary">
                          {item.institution}
                        </h3>
                        <p className="text-xs sm:text-sm font-roboto text-secondary mt-1">
                          {item.detail}
                        </p>
                        <p className="text-sm sm:text-base text-accent font-abel uppercase tracking-wider mt-2">
                          {item.title}
                        </p>
                      </article>
                    )}
                  </div>

                  {/* Center period badge (desktop) */}
                  <div className="hidden md:flex justify-center order-2 z-10">
                    <div className="w-24 h-24 rounded-full bg-surface-card border-2 border-accent text-primary flex items-center justify-center text-center text-xs font-roboto font-medium p-2.5 leading-snug shadow-md">
                      {item.period}
                    </div>
                  </div>

                  {/* Right column (desktop) / content for odd items on mobile */}
                  <div
                    className={
                      !isLeft
                        ? "md:text-left order-2 md:order-3"
                        : "hidden md:block md:order-3"
                    }
                  >
                    {!isLeft && (
                      <article className="p-6 rounded-2xl bg-surface-card border border-subtle shadow-sm hover:border-accent/50 hover:shadow-md transition-all duration-300">
                        <span className="md:hidden inline-block mb-2 px-3 py-1 rounded-full text-[11px] font-abel uppercase tracking-wider bg-accent/10 text-accent">
                          {item.period}
                        </span>
                        <h3 className="text-sm sm:text-base font-roboto font-medium uppercase text-primary">
                          {item.institution}
                        </h3>
                        <p className="text-xs sm:text-sm font-roboto text-secondary mt-1">
                          {item.detail}
                        </p>
                        <p className="text-sm sm:text-base text-accent font-abel uppercase tracking-wider mt-2">
                          {item.title}
                        </p>
                      </article>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Awards & Recognitions */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h3 className="text-lg sm:text-xl font-roboto font-medium uppercase tracking-wider text-primary text-center mb-8">
            {t.resume.awardsTitle}
          </h3>
          <div className="grid grid-cols-1 gap-5">
            {t.resume.awards.map((award) => (
              <article
                key={award.title}
                className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-surface-card border border-subtle hover:border-accent/50 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="shrink-0 w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <i className="bx bxs-award text-2xl" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm sm:text-base font-roboto font-medium uppercase text-primary">
                    {award.title}
                  </h4>
                  <p className="text-sm font-abel text-secondary leading-relaxed mt-1.5">
                    {award.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
