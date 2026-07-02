import React from "react";

/**
 * Input — single-line text field with optional label and hint.
 */
export function Input({ label = null, hint = null, invalid = false, style = {}, id, ...rest }) {
  const inputId = id || (label ? `in-${String(label).replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return (
    <div style={{ fontFamily: "var(--font-sans)", display: "flex", flexDirection: "column", gap: 6, ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)" }}>{label}</label>
      )}
      <input
        id={inputId}
        style={{
          fontFamily: "inherit",
          fontSize: 15,
          color: "var(--text-primary)",
          background: "var(--bg-raised)",
          border: `1px solid ${invalid ? "var(--decision-stop)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-md)",
          padding: "10px 13px",
          outline: "none",
          transition: "border-color var(--dur-fast), box-shadow var(--dur-fast)",
        }}
        onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = "var(--ring)"; }}
        onBlur={(e) => { e.target.style.borderColor = invalid ? "var(--decision-stop)" : "var(--border-default)"; e.target.style.boxShadow = "none"; }}
        {...rest}
      />
      {hint && (
        <span style={{ fontSize: 12, color: invalid ? "var(--decision-stop)" : "var(--text-muted)" }}>{hint}</span>
      )}
    </div>
  );
}
