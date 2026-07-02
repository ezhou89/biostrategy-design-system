import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** @default "default" */
  variant?: "default" | "raised" | "inset" | "accent";
  /** Inner padding in px. @default 24 */
  padding?: number;
}

/** Neutral container with hairline border and soft elevation. */
export declare function Card(props: CardProps): JSX.Element;
