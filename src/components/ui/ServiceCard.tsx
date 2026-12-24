interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

export function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <article className="group relative flex flex-col items-center justify-center text-center w-full h-full min-h-[240px] p-7 rounded-2xl bg-surface-card border border-subtle hover:border-accent/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
      {/* Subtle top accent bar on hover */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[3px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
      />

      <div className="mb-5 w-14 h-14 rounded-xl bg-surface-elevated border border-subtle flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300 group-hover:scale-110">
        <i className={`bx ${icon} text-3xl`} aria-hidden="true" />
      </div>

      <h3 className="text-sm sm:text-base font-roboto font-medium uppercase tracking-wider text-primary mb-3">
        {title}
      </h3>

      <p className="text-sm font-abel text-secondary leading-relaxed normal-case">
        {description}
      </p>
    </article>
  );
}
