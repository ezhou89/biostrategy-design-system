import React from "react";

/**
 * Timeline — vertical milestone list for development plans, catalysts, patient journeys.
 * items: [{ date, title, detail, state }]  state: done | current | future
 */
export function Timeline({ items = [], style = {}, ...rest }) {
  return (
    <div style={{ fontFamily: "var(--font-sans)", ...style }} {...rest}>
      {items.map((it, i) => {
        const state = it.state || "future";
        const dotC = state === "done" ? "var(--accent-strong)"
          : state === "current" ? "var(--accent)" : "var(--c-mist-300)";
        const last = i === items.length - 1;
        return (
          <div key={i} style={{ display: "flex", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: "none" }}>
              <span style={{
                width: 13, height: 13, borderRadius: 999, background: dotC, marginTop: 3,
                boxShadow: state === "current" ? "0 0 0 4px var(--accent-soft)" : "none",
              }} />
              {!last && <span style={{ width: 2, flex: 1, background: "var(--border-default)", marginTop: 4 }} />}
            </div>
            <div style={{ paddingBottom: last ? 0 : 22 }}>
              {it.date && (
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, fontWeight: 600,
                              color: "var(--accent-text)", letterSpacing: "0.02em" }}>{it.date}</div>
              )}
              <div style={{ fontSize: 15.5, fontWeight: 600, color: "var(--text-primary)", marginTop: 2 }}>{it.title}</div>
              {it.detail && (
                <div style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 3, maxWidth: "52ch", lineHeight: 1.45 }}>
                  {it.detail}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
