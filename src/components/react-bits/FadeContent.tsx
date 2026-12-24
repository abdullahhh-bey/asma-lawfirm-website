import type { ReactNode } from "react";

type FadeContentProps = {
  children: ReactNode;
  blur?: boolean;
  duration?: number;
  delay?: number;
  threshold?: number;
  initialOpacity?: number;
  className?: string;
};

export default function FadeContent({
  children,
  className = "",
}: FadeContentProps) {
  return <div className={className}>{children}</div>;
}
