import "./EmptyState.css";
import * as React from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionText?: string;
  actionHref?: string;
  icon?: React.ReactNode;
}

export const EmptyState = ({
  title,
  description = "",
  actionText,
  actionHref,
  icon,
}: EmptyStateProps) => {
  return (
    <div className="text-center py-16">
      {icon || (
        <div className="w-12 h-12 mx-auto rounded-full bg-neutral-slate/50 flex items-center justify-center mb-6">
          <svg className="w-6 h-6 text-neutral-muted" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 21l-3-3m0-3l-3 3m3-3v12a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h6l2 3 6-3z" />
          </svg>
        </div>
      )}
      <h3 className="text-xl font-medium text-neutral-charcoal mb-2">{title}</h3>
      <p className="text-neutral-muted text-base">{description}</p>
      {actionText && actionHref && (
        <a href={actionHref} className="mt-4 inline-flex items-center gap-2 text-primary hover:text-primary-pressed transition-colors">
          {actionText}
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      )}
    </div>
  );
};

EmptyState.displayName = "EmptyState";
