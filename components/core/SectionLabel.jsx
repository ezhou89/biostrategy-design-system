import React from "react";

/**
 * SectionLabel — the uppercase tracked eyebrow that leads a headline,
 * with a short accent rule. Use once at the top of a slide or section.
 */
export function SectionLabel({ children, rule = true, style = {}, ...rest }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontFamily: "var(--font-sans)",
        fontWeight: 600,
        fontSize: "var(--fs-eyebrow)",
        letterSpacing: "var(--ls-eyebrow)",
        textTransform: "uppercase",
        color: "var(--accent-text)",
        ...style,
      }}
      {...rest}
    >
      {rule && (
        <span style={{ width: 22, height: 3, borderRadius: 2, background: "var(--accent)", flex: "none" }} />
      )}
      {children}
    </div>
  );
}
