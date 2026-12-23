import "./SectionHeading.css";
import * as React from "react";

interface SectionHeadingProps {
  variant?: "h1" | "h2" | "h3" | "h4";
  className?: string;
}

export const SectionHeading = ({
  variant = "h2",
  className,
  children,
}: SectionHeadingProps & { children: React.ReactNode }) => {
  const variantStyles = {
    h1: "text-3xl font-bold tracking-tight mb-6",
    h2: "text-2xl font-semibold tracking-tight mb-6",
    h3: "text-xl font-medium tracking-tight mb-4",
    h4: "text-lg font-medium tracking-tight mb-3",
  };

  return (
    <h2 className={`${variantStyles[variant]} ${className}`}>
      {children}
    </h2>
  );
};

SectionHeading.displayName = "SectionHeading";
