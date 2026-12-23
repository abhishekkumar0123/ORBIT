import "./Badge.css";

interface BadgeProps {
  variant?: "default" | "primary" | "secondary" | "success" | "warning" | "error";
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}

export const Badge = ({
  variant = "default",
  size = "md",
  children,
}: BadgeProps) => {
  const variantClasses = {
    default: "px-2 py-1 text-xs rounded-full bg-neutral-slate text-neutral-charcoal",
    primary: "px-2 py-1 text-xs rounded-full bg-primary text-white",
    secondary: "px-2 py-1 text-xs rounded-full bg-secondary text-white",
    success: "px-2 py-1 text-xs rounded-full bg-success/10 text-success",
    warning: "px-2 py-1 text-xs rounded-full bg-warning/10 text-warning",
    error: "px-2 py-1 text-xs rounded-full bg-error/10 text-error",
  };

  const sizeClasses = {
    sm: "text-xs py-0.5",
    md: "text-sm py-1",
    lg: "text-base py-1.5",
  };

  return (
    <span className={`${variantClasses[variant]} ${sizeClasses[size]}`}>
      {children}
    </span>
  );
};

Badge.displayName = "Badge";
