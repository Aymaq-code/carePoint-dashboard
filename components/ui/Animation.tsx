import type { ReactNode, CSSProperties } from "react";

interface AnimationProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export default function Animation({
  children,
  className = "",
  delay = 0,
  duration,
}: AnimationProps) {
  const style: CSSProperties = {
    animationDelay: `${delay}ms`,
    ...(duration !== undefined && {
      animationDuration: `${duration}ms`,
    }),
  };

  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
