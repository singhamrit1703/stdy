import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

function Card({
  title,
  subtitle,
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-900
        p-7
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-blue-500/40
        hover:shadow-2xl
        ${className}
      `}
    >
      {(title || subtitle) && (
        <div className="mb-6 border-b border-zinc-800 pb-4">
          {title && (
            <h2 className="text-xl font-semibold tracking-tight text-white">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="mt-1 text-sm text-zinc-500">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {children}
    </div>
  );
}

export default Card;