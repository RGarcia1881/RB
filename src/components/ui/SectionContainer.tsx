import { useInView } from "../../hooks/useInView";
import type { SectionId } from "../../types/portfolio";

interface SectionContainerProps {
  id: SectionId;
  className?: string;
  fullBleed?: boolean;
  children: React.ReactNode;
}

export function SectionContainer({
  id,
  className = "",
  fullBleed = false,
  children,
}: SectionContainerProps) {
  const { ref, isInView } = useInView<HTMLElement>({
    threshold: 0.08,
    rootMargin: "0px 0px -40px 0px",
    once: true,
  });

  const spacingClasses = fullBleed
    ? "min-h-screen"
    : "py-20 md:py-28 px-4 sm:px-6 lg:px-8";

  return (
    <section
      ref={ref}
      id={id}
      className={`relative transition-colors duration-300 ${spacingClasses} reveal-hidden ${
        isInView ? "reveal-visible" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}
