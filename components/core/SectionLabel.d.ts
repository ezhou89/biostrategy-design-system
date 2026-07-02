import React from "react";

export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show the leading accent rule. @default true */
  rule?: boolean;
}

/** Uppercase tracked eyebrow that leads a slide or section headline. */
export declare function SectionLabel(props: SectionLabelProps): JSX.Element;
