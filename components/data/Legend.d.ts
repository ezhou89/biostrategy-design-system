import React from "react";

export interface LegendItem {
  label: React.ReactNode;
  /** Defaults to the categorical palette by position. */
  color?: string;
  /** Optional value shown after the label. */
  value?: React.ReactNode;
}

export interface LegendProps extends React.HTMLAttributes<HTMLDivElement> {
  items: LegendItem[];
  /** @default "row" */
  direction?: "row" | "column";
  /** @default "square" */
  swatch?: "square" | "dot";
}

/** Color keys for a chart, using the categorical palette by default. */
export declare function Legend(props: LegendProps): JSX.Element;
