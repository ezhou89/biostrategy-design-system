import React from "react";

/**
 * Switch — boolean toggle. Controlled via `checked` + `onChange`.
 */
export function Switch({ checked = false, onChange = null, label = null, disabled = false, style = {}, ...rest }) {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "not-allowed" : "pointer",
                    fontFamily: "var(--font-sans)", opacity: disabled ? 0.5 : 1, ...style }} {...rest}>
      <span
        onClick={() => !disabled && onChange && onChange(!checked)}
        style={{
          width: 40, height: 23, borderRadius: 999, flex: "none", position: "relative",
          background: checked ? "var(--accent)" : "var(--c-mist-300)",
          transition: "background var(--dur-base) var(--ease-standard)",
        }}
      >
        <span style={{
          position: "absolute", top: 3, left: checked ? 20 : 3,
          width: 17, height: 17, borderRadius: 999, background: "#fff",
          boxShadow: "var(--shadow-sm)",
          transition: "left var(--dur-base) var(--ease-standard)",
        }} />
      </span>
      {label && <span style={{ fontSize: 14, color: "var(--text-primary)" }}>{label}</span>}
    </label>
  );
}
