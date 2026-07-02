import React from "react";

const DEFAULT_PHASES = ["Discovery", "Preclinical", "Phase I", "Phase II", "Phase III", "Filed", "Approved"];

/**
 * PhaseBar — clinical development progress across stages.
 * Stages up to and including `current` are filled with the accent.
 */
export function PhaseBar({
  phases = DEFAULT_PHASES,
  current = "Phase II",
  compact = false,
  style = {},
  ...rest
}) {
  const idx = phases.indexOf(current);
  return (
    <div style={{ fontFamily: "var(--font-sans)", display: "flex", gap: compact ? 3 : 6,
                  alignItems: "stretch", ...style }} {...rest}>
      {phases.map((p, i) => {
        const done = i < idx;
        const active = i === idx;
        return (
          <div key={p} style={{ flex: 1, textAlign: "center" }}>
            <div style={{
              height: 8,
              borderRadius: 999,
              background: done ? "var(--accent-strong)" : active ? "var(--accent)" : "var(--c-mist-200)",
              boxShadow: active ? "0 0 0 3px var(--accent-soft)" : "none",
            }} />
            <div style={{
              marginTop: 8,
              fontSize: compact ? 10.5 : 12,
              fontWeight: active ? 600 : 500,
              color: active ? "var(--accent-text)" : done ? "var(--text-secondary)" : "var(--text-muted)",
              whiteSpace: "nowrap",
            }}>{p}</div>
          </div>
        );
      })}
    </div>
  );
}
