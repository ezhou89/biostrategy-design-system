import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default "neutral" */
  tone?: "accent" | "neutral" | "go" | "caution" | "stop";
  /** Filled instead of tinted. @default false */
  solid?: boolean;
  /** Show a leading status dot. @default false */
  dot?: boolean;
}

/** Compact status / decision marker. */
export declare function Badge(props: BadgeProps): JSX.Element;
