import React from "react";

/**
 * Button — primary action control.
 * Variants: primary (filled accent), secondary (outline), ghost (text), quiet (subtle fill).
 * Tones: accent (default, follows [data-theme]), neutral, go, stop.
 */
export function Button({
  children,
  variant = "primary",
  tone = "accent",
  size = "md",
  iconLeft = null,
  iconRight = null,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { fontSize: 13, padding: "7px 14px", gap: 7, radius: "var(--radius-sm)" },
    md: { fontSize: 15, padding: "10px 20px", gap: 8, radius: "var(--radius-md)" },
    lg: { fontSize: 17, padding: "13px 26px", gap: 10, radius: "var(--radius-md)" },
  };
  const toneColor = {
    accent: "var(--accent)",
    neutral: "var(--c-ink-900)",
    go: "var(--decision-go)",
    stop: "var(--decision-stop)",
  }[tone];
  const toneText = {
    accent: "var(--accent-text)",
    neutral: "var(--c-ink-900)",
    go: "var(--decision-go)",
    stop: "var(--decision-stop)",
  }[tone];
  const s = sizes[size];

  const base = {
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: s.fontSize,
    lineHeight: 1,
    padding: s.padding,
    borderRadius: s.radius,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast), color var(--dur-fast)",
    border: "1px solid transparent",
    whiteSpace: "nowrap",
  };

  const variants = {
    primary: { background: toneColor, color: "#fff", borderColor: toneColor },
    secondary: { background: "transparent", color: toneText, borderColor: "var(--border-strong)" },
    ghost: { background: "transparent", color: toneText, borderColor: "transparent" },
    quiet: { background: "var(--accent-soft)", color: toneText, borderColor: "transparent" },
  };

  return (
    <button
      type="button"
      disabled={disabled}
      style={{ ...base, ...variants[variant], ...style }}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
