import React from "react";

/**
 * Pill — a labeled tag / chip for categories, therapeutic areas, filters.
 * Outline by default; set active for a filled accent state.
 */
export function Pill({ children, active = false, onRemove = null, style = {}, ...rest }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        fontFamily: "var(--font-sans)",
        fontWeight: 500,
        fontSize: 13,
        lineHeight: 1,
        padding: "6px 12px",
        borderRadius: "var(--radius-pill)",
        border: "1px solid",
        borderColor: active ? "var(--accent)" : "var(--border-default)",
        background: active ? "var(--accent-soft)" : "transparent",
        color: active ? "var(--accent-text)" : "var(--text-secondary)",
        cursor: rest.onClick ? "pointer" : "default",
        ...style,
      }}
      {...rest}
    >
      {children}
      {onRemove && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(e); }}
          style={{ border: 0, background: "none", cursor: "pointer", color: "inherit",
                   font: "inherit", lineHeight: 1, padding: 0, opacity: 0.6 }}
          aria-label="Remove"
        >×</button>
      )}
    </span>
  );
}
