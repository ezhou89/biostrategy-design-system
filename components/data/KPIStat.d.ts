import React from "react";

export interface KPIStatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The figure, pre-formatted (e.g. "$4.7B", "3.2M"). */
  value: React.ReactNode;
  /** What the figure measures. */
  label: React.ReactNode;
  /** Optional change, e.g. "+12%". */
  delta?: React.ReactNode;
  /** @default "go" */
  deltaTone?: "go" | "stop" | "neutral";
  /** Small source / qualifier line. */
  caption?: React.ReactNode;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
}

/**
 * Headline metric with tabular numeral, label, optional delta and source.
 * @startingPoint section="Data" subtitle="Headline metrics with deltas and sources" viewport="700x150"
 */
export declare function KPIStat(props: KPIStatProps): JSX.Element;
