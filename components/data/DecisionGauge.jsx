import React from "react";

/**
 * DecisionGauge — a go / caution / stop verdict marker for go/no-go frameworks.
 * Renders three segments with the active verdict filled and labeled.
 */
export function DecisionGauge({
  verdict = "go",          // go | caution | stop
  label = null,            // overrides the default verdict word
  rationale = null,        // short supporting line
  layout = "horizontal",   // horizontal | stacked
  style = {},
  ...rest
}) {
  const segs = [
    { key: "stop", word: "No-Go", color: "var(--decision-stop)", soft: "var(--c-stop-100)" },
    { key: "caution", word: "Conditional", color: "var(--decision-caution)", soft: "var(--c-caution-100)" },
    { key: "go", word: "Go", color: "var(--decision-go)", soft: "var(--c-go-100)" },
  ];
  const active = segs.find((s) => s.key === verdict) || segs[2];
  return (
    <div style={{ fontFamily: "var(--font-sans)", display: layout === "stacked" ? "block" : "flex",
                  alignItems: "center", gap: 16, ...style }} {...rest}>
      <div style={{ display: "flex", gap: 4, padding: 4, borderRadius: "var(--radius-pill)",
                    background: "var(--c-fog-50)", border: "1px solid var(--border-subtle)" }}>
        {segs.map((s) => {
          const on = s.key === verdict;
          return (
            <span key={s.key} style={{
              padding: "7px 16px",
              borderRadius: "var(--radius-pill)",
              fontSize: 13,
              fontWeight: 600,
              color: on ? "#fff" : "var(--text-muted)",
              background: on ? s.color : "transparent",
              transition: "all var(--dur-base) var(--ease-standard)",
            }}>{s.word}</span>
          );
        })}
      </div>
      {(label || rationale) && (
        <div style={{ marginTop: layout === "stacked" ? 12 : 0 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: active.color }}>{label || active.word}</div>
          {rationale && (
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2, maxWidth: "44ch" }}>
              {rationale}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
