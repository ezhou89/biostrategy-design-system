import React from "react";

export interface PhaseBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Stage labels in order. Defaults to Discovery→Approved. */
  phases?: string[];
  /** The current stage (must match a label in `phases`). */
  current?: string;
  /** Tighter spacing for inline use. @default false */
  compact?: boolean;
}

/** Clinical development progress across stages, with the current stage highlighted. */
export declare function PhaseBar(props: PhaseBarProps): JSX.Element;
