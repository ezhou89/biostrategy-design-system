import React from "react";

/**
 * Legend — color keys for a chart. Pass items as {label, color} or use the
 * categorical palette automatically by omitting color.
 */
export function Legend({ items = [], direction = "row", swatch = "square", style = {}, ...rest }) {
  return (
    <div style={{ display: "flex", flexDirection: direction === "row" ? "row" : "column",
                  flexWrap: "wrap", gap: direction === "row" ? 18 : 9,
                  fontFamily: "var(--font-sans)", ...style }} {...rest}>
      {items.map((it, i) => (
        <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span style={{
            width: 12, height: 12, flex: "none",
            borderRadius: swatch === "dot" ? 999 : 3,
            background: it.color || `var(--cat-${(i % 8) + 1})`,
          }} />
          <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{it.label}</span>
          {it.value != null && (
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, fontWeight: 600, color: "var(--text-primary)" }}>
              {it.value}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
