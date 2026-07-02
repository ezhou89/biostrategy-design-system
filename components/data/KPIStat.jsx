import React from "react";

/**
 * KPIStat — a headline metric: big tabular numeral, label, optional delta and source.
 * The number uses mono tabular figures so stacked stats align.
 */
export function KPIStat({
  value,
  label,
  delta = null,            // e.g. "+12%"
  deltaTone = "go",        // go | stop | neutral
  caption = null,          // small source / qualifier
  size = "md",             // sm | md | lg
  style = {},
  ...rest
}) {
  const sizes = { sm: 34, md: 52, lg: 72 };
  const dtone = { go: "var(--decision-go)", stop: "var(--decision-stop)", neutral: "var(--text-muted)" }[deltaTone];
  return (
    <div style={{ fontFamily: "var(--font-sans)", ...style }} {...rest}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span style={{
          fontFamily: "var(--font-mono)",
          fontVariantNumeric: "tabular-nums",
          fontWeight: 500,
          fontSize: sizes[size],
          lineHeight: 1,
          letterSpacing: "-0.01em",
          color: "var(--text-primary)",
        }}>{value}</span>
        {delta && (
          <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 14, color: dtone }}>
            {delta}
          </span>
        )}
      </div>
      <div style={{ marginTop: 8, fontSize: 14, fontWeight: 600, color: "var(--text-secondary)", letterSpacing: "0.01em" }}>
        {label}
      </div>
      {caption && (
        <div style={{ marginTop: 4, fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>
          {caption}
        </div>
      )}
    </div>
  );
}
