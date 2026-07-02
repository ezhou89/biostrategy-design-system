import React from "react";

/**
 * SourceNote — the small citation / methodology line that footers a data slide.
 * Rendered in mono for a clinical, footnoted feel.
 */
export function SourceNote({ children, label = "Source", style = {}, ...rest }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        lineHeight: 1.4,
        letterSpacing: "0.01em",
        color: "var(--text-muted)",
        ...style,
      }}
      {...rest}
    >
      {label && <span style={{ fontWeight: 600 }}>{label}: </span>}
      {children}
    </div>
  );
}
