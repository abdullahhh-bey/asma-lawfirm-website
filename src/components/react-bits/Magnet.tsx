"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";

type MagnetProps = {
  children: ReactNode;
  disabled?: boolean;
  magnetStrength?: number;
  wrapperClassName?: string;
  axis?: "xy" | "x";
  maxShift?: number;
};

export default function Magnet({
  children,
  disabled = false,
  magnetStrength = 6,
  wrapperClassName = "",
  axis = "xy",
  maxShift = 6,
}: MagnetProps) {
  const magnetRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const clamp = (value: number) =>
    Math.max(-maxShift, Math.min(maxShift, value));

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const node = magnetRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPosition({
      x: clamp((event.clientX - centerX) / magnetStrength),
      y: axis === "x" ? 0 : clamp((event.clientY - centerY) / magnetStrength),
    });
  };

  return (
    <div
      ref={magnetRef}
      className={wrapperClassName}
      onMouseMove={handleMove}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      style={{
        display: wrapperClassName.includes("w-full") ? "block" : "inline-block",
      }}
    >
      <div
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}
