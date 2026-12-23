import "./Input.css";
import * as React from "react";

export interface InputProps {
  className?: string;
  variant?: "default" | "outline" | "filled";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  placeholder?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = "default", size = "md", disabled, ...props }, ref) => {
    const variantClasses = {
      default: "w-full px-3 py-2 border border-border rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-placeholder placeholder-neutral-muted",
      outline: "w-full px-3 py-2 border border-primary rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-placeholder placeholder-neutral-muted",
      filled: "w-full px-3 py-2 bg-neutral-slate rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-placeholder placeholder-neutral-muted",
    };

    const sizeClasses = {
      sm: "h-9 text-sm rounded-md",
      md: "h-10 text-base rounded-md",
      lg: "h-11 text-lg rounded-md",
    };

    const finalClassName = `${variantClasses[variant]} ${sizeClasses[size]}${className ? ` ${className}` : ""}`;

    return (
      <input
        className={finalClassName}
        disabled={disabled}
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
