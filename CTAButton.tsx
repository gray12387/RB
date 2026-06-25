interface CTAButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export default function CTAButton({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  icon,
}: CTAButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-cairo font-semibold rounded-[10px] transition-all duration-[250ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer';

  const variantClasses =
    variant === 'primary'
      ? 'bg-accent-gold text-bg-void px-9 py-3.5 shadow-btn hover:shadow-btn-hover hover:bg-accent-gold-light hover:-translate-y-0.5 active:translate-y-0 active:bg-accent-gold-dark'
      : 'bg-transparent border border-accent-gold text-accent-gold px-9 py-3.5 hover:bg-[rgba(201,169,110,0.08)] hover:text-accent-gold-light';

  const allClasses = `${baseClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <a href={href} className={allClasses} onClick={onClick}>
        {icon && <span>{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button className={allClasses} onClick={onClick}>
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
