import React from "react";

export interface QuoteProps extends React.HTMLAttributes<HTMLElement> {
  attribution?: React.ReactNode;
  role?: React.ReactNode;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
}

/** Pull quote (KOL, advisory board, VoC) with attribution. */
export declare function Quote(props: QuoteProps): JSX.Element;
