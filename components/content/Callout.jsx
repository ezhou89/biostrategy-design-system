import React from "react";

/**
 * Callout — a framed insight / takeaway box. The workhorse for "so what" lines.
 * tone: insight (accent), info (azure), caution, stop, neutral.
 */
export function Callout({ children, title = null, tone = "insight", icon = null, style = {}, ...rest }) {
  const map = {
    insight: ["var(--accent-soft)", "var(--accent)", "var(--accent-text)"],
    info: ["var(--c-azure-100)", "var(--c-azure-600)", "var(--c-azure-700)"],
    caution: ["var(--c-caution-100)", "var(--c-caution-600)", "var(--c-caution-600)"],
    stop: ["var(--c-stop-100)", "var(--c-stop-600)", "var(--c-stop-600)"],
    neutral: ["var(--bg-sunken)", "var(--border-strong)", "var(--text-primary)"],
  };
  const [bg, rule, titleC] = map[tone] || map.insight;
  return (
    <div
      style={{
        fontFamily: "var(--font-sans)",
        background: bg,
        borderLeft: `var(--border-accent) solid ${rule}`,
        borderRadius: "var(--radius-sm)",
        padding: "16px 20px",
        ...style,
      }}
      {...rest}
    >
      {title && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600,
                      letterSpacing: "0.02em", color: titleC, marginBottom: 6 }}>
          {icon}{title}
        </div>
      )}
      <div style={{ fontSize: 15.5, lineHeight: 1.5, color: "var(--text-primary)" }}>{children}</div>
    </div>
  );
}
