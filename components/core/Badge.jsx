import React from "react";

/**
 * Badge — compact status / decision marker. Often paired with a leading dot.
 * tone drives color: go / caution / stop for decisions; accent / neutral otherwise.
 */
export function Badge({ children, tone = "neutral", solid = false, dot = false, style = {}, ...rest }) {
  const map = {
    accent: ["var(--accent-soft)", "var(--accent-text)", "var(--accent)"],
    neutral: ["var(--c-fog-50)", "var(--c-graphite-600)", "var(--c-slate-400)"],
    go: ["var(--c-go-100)", "var(--c-go-600)", "var(--c-go-600)"],
    caution: ["var(--c-caution-100)", "var(--c-caution-600)", "var(--c-caution-600)"],
    stop: ["var(--c-stop-100)", "var(--c-stop-600)", "var(--c-stop-600)"],
  };
  const [bg, fg, dotC] = map[tone] || map.neutral;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "var(--font-sans)",
        fontWeight: 600,
        fontSize: 12,
        lineHeight: 1,
        letterSpacing: "0.01em",
        padding: "5px 10px",
        borderRadius: "var(--radius-pill)",
        background: solid ? dotC : bg,
        color: solid ? "#fff" : fg,
        ...style,
      }}
      {...rest}
    >
      {dot && (
        <span style={{ width: 6, height: 6, borderRadius: 999, background: solid ? "#fff" : dotC }} />
      )}
      {children}
    </span>
  );
}
