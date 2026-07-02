import React from "react";

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  /** @default "insight" */
  tone?: "insight" | "info" | "caution" | "stop" | "neutral";
  icon?: React.ReactNode;
}

/**
 * Framed insight / takeaway box — the workhorse for the "so what" line.
 * @startingPoint section="Content" subtitle="Framed insight and takeaway boxes" viewport="700x150"
 */
export declare function Callout(props: CalloutProps): JSX.Element;
