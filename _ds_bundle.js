/* @ds-bundle: {"format":3,"namespace":"MeridianBiostrategyDesignSystem_c957ad","components":[{"name":"Callout","sourcePath":"components/content/Callout.jsx"},{"name":"Quote","sourcePath":"components/content/Quote.jsx"},{"name":"SourceNote","sourcePath":"components/content/SourceNote.jsx"},{"name":"Timeline","sourcePath":"components/content/Timeline.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Pill","sourcePath":"components/core/Pill.jsx"},{"name":"SectionLabel","sourcePath":"components/core/SectionLabel.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"DecisionGauge","sourcePath":"components/data/DecisionGauge.jsx"},{"name":"KPIStat","sourcePath":"components/data/KPIStat.jsx"},{"name":"Legend","sourcePath":"components/data/Legend.jsx"},{"name":"PhaseBar","sourcePath":"components/data/PhaseBar.jsx"},{"name":"ProgressBar","sourcePath":"components/data/ProgressBar.jsx"},{"name":"TrendIndicator","sourcePath":"components/data/TrendIndicator.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"}],"sourceHashes":{"components/content/Callout.jsx":"a2250df1b754","components/content/Quote.jsx":"79f69e1eb3a9","components/content/SourceNote.jsx":"2f67ea4d83f0","components/content/Timeline.jsx":"1fb6ac3258ea","components/core/Avatar.jsx":"05be8f6c003a","components/core/Badge.jsx":"b7324f542eb0","components/core/Button.jsx":"ed6c52fd7512","components/core/Card.jsx":"48998b9d69ae","components/core/Pill.jsx":"63d09b12e19e","components/core/SectionLabel.jsx":"6cf98cf1453d","components/data/DataTable.jsx":"23d31745f2ce","components/data/DecisionGauge.jsx":"4cf1d6ac3f9c","components/data/KPIStat.jsx":"772bdd8988bf","components/data/Legend.jsx":"24671d889c81","components/data/PhaseBar.jsx":"0a6c595c37ab","components/data/ProgressBar.jsx":"a2181bb41d20","components/data/TrendIndicator.jsx":"4942eb608449","components/forms/Input.jsx":"40a5b33f5e37","components/forms/Select.jsx":"a276e9be6e9e","components/forms/Switch.jsx":"0736a6aad096"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MeridianBiostrategyDesignSystem_c957ad = window.MeridianBiostrategyDesignSystem_c957ad || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Callout — a framed insight / takeaway box. The workhorse for "so what" lines.
 * tone: insight (accent), info (azure), caution, stop, neutral.
 */
function Callout({
  children,
  title = null,
  tone = "insight",
  icon = null,
  style = {},
  ...rest
}) {
  const map = {
    insight: ["var(--accent-soft)", "var(--accent)", "var(--accent-text)"],
    info: ["var(--c-azure-100)", "var(--c-azure-600)", "var(--c-azure-700)"],
    caution: ["var(--c-caution-100)", "var(--c-caution-600)", "var(--c-caution-600)"],
    stop: ["var(--c-stop-100)", "var(--c-stop-600)", "var(--c-stop-600)"],
    neutral: ["var(--bg-sunken)", "var(--border-strong)", "var(--text-primary)"]
  };
  const [bg, rule, titleC] = map[tone] || map.insight;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      background: bg,
      borderLeft: `var(--border-accent) solid ${rule}`,
      borderRadius: "var(--radius-sm)",
      padding: "16px 20px",
      ...style
    }
  }, rest), title && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: "0.02em",
      color: titleC,
      marginBottom: 6
    }
  }, icon, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15.5,
      lineHeight: 1.5,
      color: "var(--text-primary)"
    }
  }, children));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Callout.jsx", error: String((e && e.message) || e) }); }

// components/content/Quote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Quote — a pull quote (KOL, advisory board, voice of customer) with attribution.
 * Serif body for editorial authority; accent quotation rule.
 */
function Quote({
  children,
  attribution = null,
  role = null,
  size = "md",
  style = {},
  ...rest
}) {
  const fs = {
    sm: 19,
    md: 24,
    lg: 30
  }[size];
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      paddingLeft: 22,
      borderLeft: "3px solid var(--accent)",
      fontSize: fs,
      fontWeight: 400,
      lineHeight: 1.32,
      letterSpacing: "-0.01em",
      color: "var(--text-primary)"
    }
  }, children), (attribution || role) && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 14,
      paddingLeft: 22,
      fontFamily: "var(--font-sans)"
    }
  }, attribution && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-primary)"
    }
  }, attribution), role && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      color: "var(--text-muted)"
    }
  }, attribution ? "  ·  " : "", role)));
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Quote.jsx", error: String((e && e.message) || e) }); }

// components/content/SourceNote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SourceNote — the small citation / methodology line that footers a data slide.
 * Rendered in mono for a clinical, footnoted feel.
 */
function SourceNote({
  children,
  label = "Source",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      lineHeight: 1.4,
      letterSpacing: "0.01em",
      color: "var(--text-muted)",
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600
    }
  }, label, ": "), children);
}
Object.assign(__ds_scope, { SourceNote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SourceNote.jsx", error: String((e && e.message) || e) }); }

// components/content/Timeline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Timeline — vertical milestone list for development plans, catalysts, patient journeys.
 * items: [{ date, title, detail, state }]  state: done | current | future
 */
function Timeline({
  items = [],
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), items.map((it, i) => {
    const state = it.state || "future";
    const dotC = state === "done" ? "var(--accent-strong)" : state === "current" ? "var(--accent)" : "var(--c-mist-300)";
    const last = i === items.length - 1;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 13,
        height: 13,
        borderRadius: 999,
        background: dotC,
        marginTop: 3,
        boxShadow: state === "current" ? "0 0 0 4px var(--accent-soft)" : "none"
      }
    }), !last && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 2,
        flex: 1,
        background: "var(--border-default)",
        marginTop: 4
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        paddingBottom: last ? 0 : 22
      }
    }, it.date && /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11.5,
        fontWeight: 600,
        color: "var(--accent-text)",
        letterSpacing: "0.02em"
      }
    }, it.date), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        fontWeight: 600,
        color: "var(--text-primary)",
        marginTop: 2
      }
    }, it.title), it.detail && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: "var(--text-secondary)",
        marginTop: 3,
        maxWidth: "52ch",
        lineHeight: 1.45
      }
    }, it.detail)));
  }));
}
Object.assign(__ds_scope, { Timeline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Timeline.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — person marker for advisors, KOLs, team. Shows initials or an image.
 */
function Avatar({
  name = "",
  src = null,
  size = 40,
  style = {},
  ...rest
}) {
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      borderRadius: "var(--radius-pill)",
      background: src ? "transparent" : "var(--accent-soft)",
      color: "var(--accent-text)",
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: size * 0.36,
      overflow: "hidden",
      border: "1px solid var(--border-subtle)",
      flex: "none",
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — compact status / decision marker. Often paired with a leading dot.
 * tone drives color: go / caution / stop for decisions; accent / neutral otherwise.
 */
function Badge({
  children,
  tone = "neutral",
  solid = false,
  dot = false,
  style = {},
  ...rest
}) {
  const map = {
    accent: ["var(--accent-soft)", "var(--accent-text)", "var(--accent)"],
    neutral: ["var(--c-fog-50)", "var(--c-graphite-600)", "var(--c-slate-400)"],
    go: ["var(--c-go-100)", "var(--c-go-600)", "var(--c-go-600)"],
    caution: ["var(--c-caution-100)", "var(--c-caution-600)", "var(--c-caution-600)"],
    stop: ["var(--c-stop-100)", "var(--c-stop-600)", "var(--c-stop-600)"]
  };
  const [bg, fg, dotC] = map[tone] || map.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: 1,
      letterSpacing: "0.01em",
      padding: "5px 10px",
      borderRadius: "var(--radius-pill)",
      background: solid ? dotC : bg,
      color: solid ? "#fff" : fg,
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 999,
      background: solid ? "#fff" : dotC
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — primary action control.
 * Variants: primary (filled accent), secondary (outline), ghost (text), quiet (subtle fill).
 * Tones: accent (default, follows [data-theme]), neutral, go, stop.
 */
function Button({
  children,
  variant = "primary",
  tone = "accent",
  size = "md",
  iconLeft = null,
  iconRight = null,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: 13,
      padding: "7px 14px",
      gap: 7,
      radius: "var(--radius-sm)"
    },
    md: {
      fontSize: 15,
      padding: "10px 20px",
      gap: 8,
      radius: "var(--radius-md)"
    },
    lg: {
      fontSize: 17,
      padding: "13px 26px",
      gap: 10,
      radius: "var(--radius-md)"
    }
  };
  const toneColor = {
    accent: "var(--accent)",
    neutral: "var(--c-ink-900)",
    go: "var(--decision-go)",
    stop: "var(--decision-stop)"
  }[tone];
  const toneText = {
    accent: "var(--accent-text)",
    neutral: "var(--c-ink-900)",
    go: "var(--decision-go)",
    stop: "var(--decision-stop)"
  }[tone];
  const s = sizes[size];
  const base = {
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: s.fontSize,
    lineHeight: 1,
    padding: s.padding,
    borderRadius: s.radius,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast), color var(--dur-fast)",
    border: "1px solid transparent",
    whiteSpace: "nowrap"
  };
  const variants = {
    primary: {
      background: toneColor,
      color: "#fff",
      borderColor: toneColor
    },
    secondary: {
      background: "transparent",
      color: toneText,
      borderColor: "var(--border-strong)"
    },
    ghost: {
      background: "transparent",
      color: toneText,
      borderColor: "transparent"
    },
    quiet: {
      background: "var(--accent-soft)",
      color: toneText,
      borderColor: "transparent"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — neutral container with hairline border and soft elevation.
 * variant: default (border), raised (shadow), inset (sunken fill), accent (left rule).
 */
function Card({
  children,
  variant = "default",
  padding = 24,
  style = {},
  ...rest
}) {
  const variants = {
    default: {
      background: "var(--bg-raised)",
      border: "1px solid var(--border-default)",
      boxShadow: "var(--shadow-xs)"
    },
    raised: {
      background: "var(--bg-raised)",
      border: "1px solid var(--border-subtle)",
      boxShadow: "var(--shadow-md)"
    },
    inset: {
      background: "var(--bg-sunken)",
      border: "1px solid var(--border-subtle)",
      boxShadow: "none"
    },
    accent: {
      background: "var(--bg-raised)",
      border: "1px solid var(--border-default)",
      borderLeft: "var(--border-accent) solid var(--accent)",
      boxShadow: "var(--shadow-xs)"
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: "var(--radius-lg)",
      padding,
      fontFamily: "var(--font-sans)",
      color: "var(--text-primary)",
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Pill — a labeled tag / chip for categories, therapeutic areas, filters.
 * Outline by default; set active for a filled accent state.
 */
function Pill({
  children,
  active = false,
  onRemove = null,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), children, onRemove && /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    style: {
      border: 0,
      background: "none",
      cursor: "pointer",
      color: "inherit",
      font: "inherit",
      lineHeight: 1,
      padding: 0,
      opacity: 0.6
    },
    "aria-label": "Remove"
  }, "\xD7"));
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Pill.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionLabel — the uppercase tracked eyebrow that leads a headline,
 * with a short accent rule. Use once at the top of a slide or section.
 */
function SectionLabel({
  children,
  rule = true,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: "var(--fs-eyebrow)",
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      color: "var(--accent-text)",
      ...style
    }
  }, rest), rule && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 3,
      borderRadius: 2,
      background: "var(--accent)",
      flex: "none"
    }
  }), children);
}
Object.assign(__ds_scope, { SectionLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionLabel.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * DataTable — clean comparison table. columns: [{key,label,align,mono}], rows: [{...}].
 * Numeric columns use mono tabular figures; supports an emphasized column.
 */
function DataTable({
  columns = [],
  rows = [],
  emphasizeCol = null,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("table", _extends({
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    style: {
      textAlign: c.align || "left",
      padding: "10px 14px",
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      borderBottom: "1.5px solid var(--border-strong)",
      whiteSpace: "nowrap"
    }
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, ri) => /*#__PURE__*/React.createElement("tr", {
    key: ri,
    style: {
      background: ri % 2 ? "var(--bg-sunken)" : "transparent"
    }
  }, columns.map(c => {
    const emph = c.key === emphasizeCol;
    return /*#__PURE__*/React.createElement("td", {
      key: c.key,
      style: {
        textAlign: c.align || "left",
        padding: "11px 14px",
        borderBottom: "1px solid var(--border-subtle)",
        fontFamily: c.mono ? "var(--font-mono)" : "inherit",
        fontVariantNumeric: c.mono ? "tabular-nums" : "normal",
        fontWeight: emph ? 600 : 400,
        color: emph ? "var(--accent-text)" : "var(--text-primary)"
      }
    }, r[c.key]);
  })))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/data/DecisionGauge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * DecisionGauge — a go / caution / stop verdict marker for go/no-go frameworks.
 * Renders three segments with the active verdict filled and labeled.
 */
function DecisionGauge({
  verdict = "go",
  // go | caution | stop
  label = null,
  // overrides the default verdict word
  rationale = null,
  // short supporting line
  layout = "horizontal",
  // horizontal | stacked
  style = {},
  ...rest
}) {
  const segs = [{
    key: "stop",
    word: "No-Go",
    color: "var(--decision-stop)",
    soft: "var(--c-stop-100)"
  }, {
    key: "caution",
    word: "Conditional",
    color: "var(--decision-caution)",
    soft: "var(--c-caution-100)"
  }, {
    key: "go",
    word: "Go",
    color: "var(--decision-go)",
    soft: "var(--c-go-100)"
  }];
  const active = segs.find(s => s.key === verdict) || segs[2];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      display: layout === "stacked" ? "block" : "flex",
      alignItems: "center",
      gap: 16,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      padding: 4,
      borderRadius: "var(--radius-pill)",
      background: "var(--c-fog-50)",
      border: "1px solid var(--border-subtle)"
    }
  }, segs.map(s => {
    const on = s.key === verdict;
    return /*#__PURE__*/React.createElement("span", {
      key: s.key,
      style: {
        padding: "7px 16px",
        borderRadius: "var(--radius-pill)",
        fontSize: 13,
        fontWeight: 600,
        color: on ? "#fff" : "var(--text-muted)",
        background: on ? s.color : "transparent",
        transition: "all var(--dur-base) var(--ease-standard)"
      }
    }, s.word);
  })), (label || rationale) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: layout === "stacked" ? 12 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: active.color
    }
  }, label || active.word), rationale && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 2,
      maxWidth: "44ch"
    }
  }, rationale)));
}
Object.assign(__ds_scope, { DecisionGauge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DecisionGauge.jsx", error: String((e && e.message) || e) }); }

// components/data/KPIStat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * KPIStat — a headline metric: big tabular numeral, label, optional delta and source.
 * The number uses mono tabular figures so stacked stats align.
 */
function KPIStat({
  value,
  label,
  delta = null,
  // e.g. "+12%"
  deltaTone = "go",
  // go | stop | neutral
  caption = null,
  // small source / qualifier
  size = "md",
  // sm | md | lg
  style = {},
  ...rest
}) {
  const sizes = {
    sm: 34,
    md: 52,
    lg: 72
  };
  const dtone = {
    go: "var(--decision-go)",
    stop: "var(--decision-stop)",
    neutral: "var(--text-muted)"
  }[deltaTone];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontVariantNumeric: "tabular-nums",
      fontWeight: 500,
      fontSize: sizes[size],
      lineHeight: 1,
      letterSpacing: "-0.01em",
      color: "var(--text-primary)"
    }
  }, value), delta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: 14,
      color: dtone
    }
  }, delta)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-secondary)",
      letterSpacing: "0.01em"
    }
  }, label), caption && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      color: "var(--text-muted)"
    }
  }, caption));
}
Object.assign(__ds_scope, { KPIStat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/KPIStat.jsx", error: String((e && e.message) || e) }); }

// components/data/Legend.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Legend — color keys for a chart. Pass items as {label, color} or use the
 * categorical palette automatically by omitting color.
 */
function Legend({
  items = [],
  direction = "row",
  swatch = "square",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: direction === "row" ? "row" : "column",
      flexWrap: "wrap",
      gap: direction === "row" ? 18 : 9,
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      flex: "none",
      borderRadius: swatch === "dot" ? 999 : 3,
      background: it.color || `var(--cat-${i % 8 + 1})`
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)"
    }
  }, it.label), it.value != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12.5,
      fontWeight: 600,
      color: "var(--text-primary)"
    }
  }, it.value))));
}
Object.assign(__ds_scope, { Legend });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Legend.jsx", error: String((e && e.message) || e) }); }

// components/data/PhaseBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DEFAULT_PHASES = ["Discovery", "Preclinical", "Phase I", "Phase II", "Phase III", "Filed", "Approved"];

/**
 * PhaseBar — clinical development progress across stages.
 * Stages up to and including `current` are filled with the accent.
 */
function PhaseBar({
  phases = DEFAULT_PHASES,
  current = "Phase II",
  compact = false,
  style = {},
  ...rest
}) {
  const idx = phases.indexOf(current);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      display: "flex",
      gap: compact ? 3 : 6,
      alignItems: "stretch",
      ...style
    }
  }, rest), phases.map((p, i) => {
    const done = i < idx;
    const active = i === idx;
    return /*#__PURE__*/React.createElement("div", {
      key: p,
      style: {
        flex: 1,
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 8,
        borderRadius: 999,
        background: done ? "var(--accent-strong)" : active ? "var(--accent)" : "var(--c-mist-200)",
        boxShadow: active ? "0 0 0 3px var(--accent-soft)" : "none"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        fontSize: compact ? 10.5 : 12,
        fontWeight: active ? 600 : 500,
        color: active ? "var(--accent-text)" : done ? "var(--text-secondary)" : "var(--text-muted)",
        whiteSpace: "nowrap"
      }
    }, p));
  }));
}
Object.assign(__ds_scope, { PhaseBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/PhaseBar.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProgressBar — a labeled horizontal bar with a value, optional target marker.
 * Used for capture rates, share, funnel conversion, attainment vs goal.
 */
function ProgressBar({
  value = 0,
  // 0–100
  label = null,
  valueLabel = null,
  // overrides the % readout
  target = null,
  // 0–100, draws a marker
  color = "var(--accent)",
  height = 10,
  style = {},
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), (label || valueLabel || value != null) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 500,
      color: "var(--text-secondary)"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-primary)"
    }
  }, valueLabel != null ? valueLabel : `${pct}%`)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height,
      borderRadius: 999,
      background: "var(--c-mist-100)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      width: `${pct}%`,
      background: color,
      borderRadius: 999,
      transition: "width var(--dur-slow) var(--ease-standard)"
    }
  })), target != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: `${target}%`,
      top: -height - 4,
      width: 2,
      height: height + 8,
      background: "var(--c-ink-900)"
    },
    title: `Target ${target}%`
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/data/TrendIndicator.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TrendIndicator — a small directional delta (▲ / ▼ / —) with tabular value.
 * Direction is inferred from the sign of `value` unless `direction` is set.
 */
function TrendIndicator({
  value,
  direction = null,
  invertColor = false,
  suffix = "",
  style = {},
  ...rest
}) {
  const num = typeof value === "number" ? value : parseFloat(value);
  const dir = direction || (num > 0 ? "up" : num < 0 ? "down" : "flat");
  const glyph = {
    up: "▲",
    down: "▼",
    flat: "—"
  }[dir];
  let tone = dir === "flat" ? "var(--text-muted)" : dir === "up" ? "var(--decision-go)" : "var(--decision-stop)";
  if (invertColor && dir !== "flat") {
    tone = dir === "up" ? "var(--decision-stop)" : "var(--decision-go)";
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      color: tone,
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: 13,
      fontVariantNumeric: "tabular-nums",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10
    }
  }, glyph), typeof value === "number" ? Math.abs(value) : value, suffix);
}
Object.assign(__ds_scope, { TrendIndicator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/TrendIndicator.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — single-line text field with optional label and hint.
 */
function Input({
  label = null,
  hint = null,
  invalid = false,
  style = {},
  id,
  ...rest
}) {
  const inputId = id || (label ? `in-${String(label).replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-secondary)"
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    style: {
      fontFamily: "inherit",
      fontSize: 15,
      color: "var(--text-primary)",
      background: "var(--bg-raised)",
      border: `1px solid ${invalid ? "var(--decision-stop)" : "var(--border-default)"}`,
      borderRadius: "var(--radius-md)",
      padding: "10px 13px",
      outline: "none",
      transition: "border-color var(--dur-fast), box-shadow var(--dur-fast)"
    },
    onFocus: e => {
      e.target.style.borderColor = "var(--accent)";
      e.target.style.boxShadow = "var(--ring)";
    },
    onBlur: e => {
      e.target.style.borderColor = invalid ? "var(--decision-stop)" : "var(--border-default)";
      e.target.style.boxShadow = "none";
    }
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: invalid ? "var(--decision-stop)" : "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Select — styled dropdown. options: [{value,label}] or string[].
 */
function Select({
  label = null,
  options = [],
  style = {},
  id,
  ...rest
}) {
  const norm = options.map(o => typeof o === "string" ? {
    value: o,
    label: o
  } : o);
  const selId = id || (label ? `sel-${String(label).replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-secondary)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    style: {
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
      cursor: "pointer"
    }
  }, rest), norm.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: 13,
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      color: "var(--text-muted)",
      fontSize: 11
    }
  }, "▼")));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — boolean toggle. Controlled via `checked` + `onChange`.
 */
function Switch({
  checked = false,
  onChange = null,
  label = null,
  disabled = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily: "var(--font-sans)",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 40,
      height: 23,
      borderRadius: 999,
      flex: "none",
      position: "relative",
      background: checked ? "var(--accent)" : "var(--c-mist-300)",
      transition: "background var(--dur-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: checked ? 20 : 3,
      width: 17,
      height: 17,
      borderRadius: 999,
      background: "#fff",
      boxShadow: "var(--shadow-sm)",
      transition: "left var(--dur-base) var(--ease-standard)"
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--text-primary)"
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.SourceNote = __ds_scope.SourceNote;

__ds_ns.Timeline = __ds_scope.Timeline;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.SectionLabel = __ds_scope.SectionLabel;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.DecisionGauge = __ds_scope.DecisionGauge;

__ds_ns.KPIStat = __ds_scope.KPIStat;

__ds_ns.Legend = __ds_scope.Legend;

__ds_ns.PhaseBar = __ds_scope.PhaseBar;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.TrendIndicator = __ds_scope.TrendIndicator;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

})();
