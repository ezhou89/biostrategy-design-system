import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: "primary" | "secondary" | "ghost" | "quiet";
  /** Color role. accent follows the active [data-theme]. @default "accent" */
  tone?: "accent" | "neutral" | "go" | "stop";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  disabled?: boolean;
}

/**
 * Primary action control for Meridian surfaces and interactive decks.
 * @startingPoint section="Core" subtitle="Buttons in every variant, tone, and size" viewport="700x150"
 */
export declare function Button(props: ButtonProps): JSX.Element;
