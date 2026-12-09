interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  description,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  const titleColor = light ? 'text-white' : 'text-brand-dark';
  const descColor = light ? 'text-white/70' : 'text-brand-dark/70';
  const badgeBg = light ? 'bg-white/20 text-white' : 'bg-brand-light-purple/30 text-brand-purple';

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      {badge && (
        <span
          className={`${badgeBg} rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest w-fit`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight ${titleColor}`}
        style={{ fontFamily: 'var(--font-cabinet)' }}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-lg max-w-2xl mt-2 leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
