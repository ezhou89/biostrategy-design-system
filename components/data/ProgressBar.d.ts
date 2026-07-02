import React from "react";

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Fill percentage, 0–100. */
  value?: number;
  label?: React.ReactNode;
  /** Overrides the % readout (e.g. "3.2M of 5M"). */
  valueLabel?: React.ReactNode;
  /** Draws a target marker at this percentage. */
  target?: number;
  /** Bar color. @default "var(--accent)" */
  color?: string;
  /** Bar thickness in px. @default 10 */
  height?: number;
}

/** Labeled horizontal bar with value and optional target marker. */
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
