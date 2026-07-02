import React from "react";

/**
 * ProgressBar — a labeled horizontal bar with a value, optional target marker.
 * Used for capture rates, share, funnel conversion, attainment vs goal.
 */
export function ProgressBar({
  value = 0,               // 0–100
  label = null,
  valueLabel = null,       // overrides the % readout
  target = null,           // 0–100, draws a marker
  color = "var(--accent)",
  height = 10,
  style = {},
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div style={{ fontFamily: "var(--font-sans)", ...style }} {...rest}>
      {(label || valueLabel || value != null) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 7 }}>
          <span style={{ fontSize: 13.5, fontWeight: 500, color: "var(--text-secondary)" }}>{label}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
            {valueLabel != null ? valueLabel : `${pct}%`}
          </span>
        </div>
      )}
      <div style={{ position: "relative", height, borderRadius: 999, background: "var(--c-mist-100)", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, width: `${pct}%`, background: color,
                      borderRadius: 999, transition: "width var(--dur-slow) var(--ease-standard)" }} />
      </div>
      {target != null && (
        <div style={{ position: "relative", height: 0 }}>
          <div style={{ position: "absolute", left: `${target}%`, top: -height - 4, width: 2, height: height + 8,
                        background: "var(--c-ink-900)" }} title={`Target ${target}%`} />
        </div>
      )}
    </div>
  );
}
