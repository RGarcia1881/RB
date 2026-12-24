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
      <p className="text-sm font-abel text-secondary uppercase tracking-widest mb-2">
        {eyebrow}
      </p>
      <div className="mx-auto mb-4 h-[2px] w-6 bg-secondary rounded-full" />
      <h2 className="text-2xl md:text-3xl font-roboto text-primary uppercase">
        {title}
      </h2>
    </header>
  );
}
