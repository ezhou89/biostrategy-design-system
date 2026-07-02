import React from "react";

/**
 * DataTable — clean comparison table. columns: [{key,label,align,mono}], rows: [{...}].
 * Numeric columns use mono tabular figures; supports an emphasized column.
 */
export function DataTable({ columns = [], rows = [], emphasizeCol = null, style = {}, ...rest }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--font-sans)",
                    fontSize: 14, ...style }} {...rest}>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key} style={{
              textAlign: c.align || "left",
              padding: "10px 14px",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              borderBottom: "1.5px solid var(--border-strong)",
              whiteSpace: "nowrap",
            }}>{c.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, ri) => (
          <tr key={ri} style={{ background: ri % 2 ? "var(--bg-sunken)" : "transparent" }}>
            {columns.map((c) => {
              const emph = c.key === emphasizeCol;
              return (
                <td key={c.key} style={{
                  textAlign: c.align || "left",
                  padding: "11px 14px",
                  borderBottom: "1px solid var(--border-subtle)",
                  fontFamily: c.mono ? "var(--font-mono)" : "inherit",
                  fontVariantNumeric: c.mono ? "tabular-nums" : "normal",
                  fontWeight: emph ? 600 : 400,
                  color: emph ? "var(--accent-text)" : "var(--text-primary)",
                }}>{r[c.key]}</td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
