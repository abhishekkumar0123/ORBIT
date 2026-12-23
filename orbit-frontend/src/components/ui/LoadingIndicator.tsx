import "./LoadingIndicator.css";

interface LoadingIndicatorProps {
  size?: "sm" | "md" | "lg";
}

export const LoadingIndicator = ({
  size = "md",
}: LoadingIndicatorProps) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div
      className={`${sizeClasses[size]} rounded-md bg-neutral-slate animate-spin flex items-center justify-center`}
      aria-busy="true"
      aria-label="Loading"
    />
  );
};

LoadingIndicator.displayName = "LoadingIndicator";
