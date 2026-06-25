interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'right';
  className?: string;
}

export default function SectionTitle({ title, subtitle, align = 'center', className = '' }: SectionTitleProps) {
  return (
    <div className={`${align === 'center' ? 'text-center' : 'text-right'} ${className}`}>
      <h2 className="font-cairo font-bold text-text-primary leading-tight tracking-wide"
        style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="font-cairo text-text-secondary mt-2" style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}>
          {subtitle}
        </p>
      )}
      <div className={`glow-line mt-4 ${align === 'center' ? 'mx-auto' : ''}`} />
    </div>
  );
}
