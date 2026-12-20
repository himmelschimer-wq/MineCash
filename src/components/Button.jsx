import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconRight: IconRight,
  onClick,
  type = 'button',
  ...props
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2.5 font-heading font-semibold tracking-wide rounded-xl transition-all duration-300 cursor-pointer overflow-hidden select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C] disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-gradient-to-r from-[#00C878] to-[#B6FF5C] text-[#050B08] shadow-[0_0_24px_rgba(0,200,120,0.35)] hover:shadow-[0_0_36px_rgba(182,255,92,0.5)] hover:-translate-y-0.5 active:translate-y-0 shimmer-hover',
    secondary:
      'bg-[#101C16]/80 text-[#F3F7F2] border border-[#00C878]/35 backdrop-blur-md hover:border-[#B6FF5C]/70 hover:bg-[#102B1B]/80 hover:shadow-[0_0_24px_rgba(0,200,120,0.2)] hover:-translate-y-0.5',
    ghost:
      'bg-transparent text-[#9AA89E] hover:text-[#F3F7F2] hover:bg-[#102B1B]/50 border border-transparent hover:border-[#00C878]/20',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs uppercase',
    md: 'px-6 py-3 text-sm uppercase',
    lg: 'px-8 py-4 text-sm md:text-base uppercase',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {IconRight && <IconRight className="w-4 h-4 shrink-0" />}
    </button>
  );
}
