import React from "react";

export interface DecisionGaugeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** @default "go" */
  verdict?: "go" | "caution" | "stop";
  /** Override the verdict word. */
  label?: React.ReactNode;
  /** Short supporting line. */
  rationale?: React.ReactNode;
  /** @default "horizontal" */
  layout?: "horizontal" | "stacked";
}

/**
 * Go / Conditional / No-Go verdict marker for go/no-go frameworks.
 * @startingPoint section="Data" subtitle="Go / Conditional / No-Go verdict marker" viewport="700x150"
 */
export declare function DecisionGauge(props: DecisionGaugeProps): JSX.Element;
