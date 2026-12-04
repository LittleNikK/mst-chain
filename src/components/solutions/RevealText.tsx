"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import "./RevealText.css";

type RevealTextProps = {
  lines: ReactNode[];
  delay?: number;
  stagger?: number;
  className?: string;
  lineClassNames?: string[];
  as?: "h1" | "h2";
  active?: boolean;
  style?: CSSProperties;
};

export default function RevealText({
  lines,
  delay = 0.2,
  stagger = 0.12,
  className = "",
  lineClassNames = [],
  as = "h1",
  active: controlledActive,
  style,
}: RevealTextProps) {
  const [mountedActive, setMountedActive] = useState(false);

  useEffect(() => {
    if (controlledActive !== undefined) return;
    const id = requestAnimationFrame(() => setMountedActive(true));
    return () => cancelAnimationFrame(id);
  }, [controlledActive]);

  const isActive =
    controlledActive !== undefined ? controlledActive : mountedActive;
  const Tag = as;

  return (
    <Tag
      className={`reveal ${isActive ? "is-active" : ""} ${className}`}
      style={style}
    >
      {lines.map((line, i) => (
        <span className="reveal__mask" key={i}>
          <span
            className={`reveal__line ${lineClassNames[i] ?? ""}`}
            style={{ "--d": `${delay + i * stagger}s` } as CSSProperties}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
