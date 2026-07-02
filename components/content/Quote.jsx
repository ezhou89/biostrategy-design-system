import React from "react";

/**
 * Quote — a pull quote (KOL, advisory board, voice of customer) with attribution.
 * Serif body for editorial authority; accent quotation rule.
 */
export function Quote({ children, attribution = null, role = null, size = "md", style = {}, ...rest }) {
  const fs = { sm: 19, md: 24, lg: 30 }[size];
  return (
    <figure style={{ margin: 0, fontFamily: "var(--font-display)", ...style }} {...rest}>
      <blockquote style={{
        margin: 0,
        paddingLeft: 22,
        borderLeft: "3px solid var(--accent)",
        fontSize: fs,
        fontWeight: 400,
        lineHeight: 1.32,
        letterSpacing: "-0.01em",
        color: "var(--text-primary)",
      }}>
        {children}
      </blockquote>
      {(attribution || role) && (
        <figcaption style={{ marginTop: 14, paddingLeft: 22, fontFamily: "var(--font-sans)" }}>
          {attribution && (
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{attribution}</span>
          )}
          {role && (
            <span style={{ fontSize: 13.5, color: "var(--text-muted)" }}>
              {attribution ? "  ·  " : ""}{role}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
