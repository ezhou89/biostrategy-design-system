import React from "react";

export interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Filled accent state. @default false */
  active?: boolean;
  /** Render a × control; called on click. */
  onRemove?: (e: React.MouseEvent) => void;
}

/** Labeled tag / chip for categories, therapeutic areas, and filters. */
export declare function Pill(props: PillProps): JSX.Element;
