'use client';

import { ArrowUpRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  hasArrow?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  hasArrow = false,
  className = '',
  onClick,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 cursor-pointer active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple';

  const variants = {
    primary:
      'bg-brand-lime text-brand-dark hover:bg-brand-lime-hover hover:scale-[1.03] shadow-lg shadow-brand-lime/30',
    secondary:
      'bg-transparent text-brand-purple border-2 border-brand-purple hover:bg-brand-purple hover:text-white',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-xs',
    md: 'px-7 py-3.5 text-sm',
    lg: 'px-9 py-4 text-base',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
        {hasArrow && <ArrowUpRight className="w-4 h-4" />}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
      {hasArrow && <ArrowUpRight className="w-4 h-4" />}
    </button>
  );
}
