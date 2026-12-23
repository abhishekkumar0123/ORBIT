import "./Button.css";
import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  block?: boolean;
  loading?: boolean;
  disabled?: boolean;
  asChild?: boolean;
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", block, loading, disabled, asChild, children, ...props }, ref) => {
    const sizeClasses = {
      sm: "h-9 py-1.5 text-sm",
      md: "h-10 py-2 text-base",
      lg: "h-11 py-3 text-lg",
    };

    const variantClasses = {
      primary: "bg-primary text-white hover:bg-primary-hover active:bg-primary-pressed",
      secondary: "bg-secondary text-white hover:bg-secondary-hover active:bg-secondary-pressed",
      ghost: "bg-transparent text-primary hover:bg-neutral-warm-slate active:bg-neutral-warm-slate/50",
      outline: "border border-primary text-primary hover:bg-primary hover:text-white active:bg-primary-pressed active:text-white",
    };

    const baseClasses = `
      inline-flex items-center justify-center rounded-md 
      font-medium transition-colors focus-visible:outline-none 
      focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 
      disabled:opacity-50 disabled:cursor-not-allowed 
      ${sizeClasses[size]}
    `;

    const wrapperClass = `${baseClasses} ${variantClasses[variant]}`;
    const finalClass = block ? `${wrapperClass} w-full` : wrapperClass;

    if (asChild && ref) {
      return <span className="relative inline-flex items-center justify-center"><slot /></span>;
    }

    return (
      <button
        className={finalClass}
        disabled={disabled || loading}
        type="button"
        ref={ref}
        {...props}
      >
        {loading ? (
          <>
            <svg
              className="w-4 h-4 animate-spin mr-2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                strokeWidth="2"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V4c0-3.3 1.7-6.1 4.5-8.5S14 1.3 17.5 3.5c1.5 1.8 1.5 4.6 0 6.5A13.72 13.72 0 012.1 15a13.72 13.72 0 017.9-5.9zM12 8c1.1 0 2 .9 2 2s-.9 2-2 2-2 .9-2-2 .9-2 2-2z"
              />
            </svg>
          </>
        ) : children || (loading && "Loading...")}
      </button>
    );
  }
);

Button.displayName = "Button";
