import React from "react";

export interface TimelineItem {
  date?: React.ReactNode;
  title: React.ReactNode;
  detail?: React.ReactNode;
  /** @default "future" */
  state?: "done" | "current" | "future";
}

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  items: TimelineItem[];
}

/** Vertical milestone list for development plans, catalysts, and patient journeys. */
export declare function Timeline(props: TimelineProps): JSX.Element;
