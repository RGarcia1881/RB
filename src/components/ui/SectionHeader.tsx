interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`text-center mb-12 md:mb-16 ${className}`}>
      <p className="text-xs sm:text-sm font-abel text-secondary uppercase tracking-[0.25em] mb-2">
        {eyebrow}
      </p>
      <div className="mx-auto mb-4 h-[2px] w-10 bg-accent rounded-full" />
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-roboto font-medium text-primary uppercase tracking-wide">
        {title}
      </h2>
    </header>
  );
}
