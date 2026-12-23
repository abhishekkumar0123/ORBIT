import "./Avatar.css";
import * as React from "react";

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg";
}

export const Avatar = ({
  src,
  alt = "User",
  size = "md",
}: AvatarProps) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  const initials = alt.split(" ").map((n: string) => n[0]).join("").toUpperCase();

  return src ? (
    <img
      src={src}
      alt={alt}
      className={sizeClasses[size]}
      loading="lazy"
    />
  ) : (
    <div
      className={`flex items-center justify-center rounded-full bg-primary text-white font-medium ${sizeClasses[size]}`}
    >
      {initials}
    </div>
  );
};

Avatar.displayName = "Avatar";
