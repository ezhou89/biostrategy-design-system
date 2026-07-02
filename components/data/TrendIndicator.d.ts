import React from "react";

export interface TrendIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number | string;
  /** Force direction; otherwise inferred from the sign of `value`. */
  direction?: "up" | "down" | "flat";
  /** Swap colors when up is bad (e.g. cost, mortality). @default false */
  invertColor?: boolean;
  /** Trailing unit, e.g. "%" or "pp". */
  suffix?: string;
}

/** Small directional delta (▲/▼/—) with tabular value. */
export declare function TrendIndicator(props: TrendIndicatorProps): JSX.Element;
