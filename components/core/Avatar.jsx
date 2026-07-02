import React from "react";

/**
 * Avatar — person marker for advisors, KOLs, team. Shows initials or an image.
 */
export function Avatar({ name = "", src = null, size = 40, style = {}, ...rest }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <span
      style={{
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
        ...style,
      }}
      {...rest}
    >
      {src ? (
        <img src={src} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        initials
      )}
    </span>
  );
}
