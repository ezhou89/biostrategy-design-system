import React from "react";

/**
 * Card — neutral container with hairline border and soft elevation.
 * variant: default (border), raised (shadow), inset (sunken fill), accent (left rule).
 */
export function Card({ children, variant = "default", padding = 24, style = {}, ...rest }) {
  const variants = {
    default: { background: "var(--bg-raised)", border: "1px solid var(--border-default)", boxShadow: "var(--shadow-xs)" },
    raised: { background: "var(--bg-raised)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-md)" },
    inset: { background: "var(--bg-sunken)", border: "1px solid var(--border-subtle)", boxShadow: "none" },
    accent: { background: "var(--bg-raised)", border: "1px solid var(--border-default)",
              borderLeft: "var(--border-accent) solid var(--accent)", boxShadow: "var(--shadow-xs)" },
  };
  return (
    <div
      style={{
        borderRadius: "var(--radius-lg)",
        padding,
        fontFamily: "var(--font-sans)",
        color: "var(--text-primary)",
        ...variants[variant],
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
