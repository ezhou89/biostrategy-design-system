import React from "react";

/**
 * Select — styled dropdown. options: [{value,label}] or string[].
 */
export function Select({ label = null, options = [], style = {}, id, ...rest }) {
  const norm = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const selId = id || (label ? `sel-${String(label).replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return (
    <div style={{ fontFamily: "var(--font-sans)", display: "flex", flexDirection: "column", gap: 6, ...style }}>
      {label && (
        <label htmlFor={selId} style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)" }}>{label}</label>
      )}
      <div style={{ position: "relative" }}>
        <select
          id={selId}
          style={{
            appearance: "none",
            width: "100%",
            fontFamily: "inherit",
            fontSize: 15,
            color: "var(--text-primary)",
            background: "var(--bg-raised)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-md)",
            padding: "10px 36px 10px 13px",
            outline: "none",
            cursor: "pointer",
          }}
          {...rest}
        >
          {norm.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <span style={{ position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)",
                       pointerEvents: "none", color: "var(--text-muted)", fontSize: 11 }}>▼</span>
      </div>
    </div>
  );
}
