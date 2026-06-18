import { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
  loading?: boolean;
}

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-blue-700 focus:ring-blue-300',
  secondary: 'bg-secondary text-white hover:bg-slate-800 focus:ring-slate-300',
  ghost: 'bg-white text-secondary border border-slate-200 hover:border-primary hover:text-primary',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300'
};

export function Button({ children, variant = 'primary', loading, className = '', disabled, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
}
