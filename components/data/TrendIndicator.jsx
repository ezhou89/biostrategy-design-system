import React from "react";

/**
 * TrendIndicator — a small directional delta (▲ / ▼ / —) with tabular value.
 * Direction is inferred from the sign of `value` unless `direction` is set.
 */
export function TrendIndicator({ value, direction = null, invertColor = false, suffix = "", style = {}, ...rest }) {
  const num = typeof value === "number" ? value : parseFloat(value);
  const dir = direction || (num > 0 ? "up" : num < 0 ? "down" : "flat");
  const glyph = { up: "▲", down: "▼", flat: "—" }[dir];
  let tone = dir === "flat" ? "var(--text-muted)"
    : dir === "up" ? "var(--decision-go)" : "var(--decision-stop)";
  if (invertColor && dir !== "flat") {
    tone = dir === "up" ? "var(--decision-stop)" : "var(--decision-go)";
  }
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: tone,
                   fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 13,
                   fontVariantNumeric: "tabular-nums", ...style }} {...rest}>
      <span style={{ fontSize: 10 }}>{glyph}</span>
      {typeof value === "number" ? Math.abs(value) : value}{suffix}
    </span>
  );
}
