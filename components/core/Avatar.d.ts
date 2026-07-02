import React from "react";

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Full name — initials are derived from it. */
  name?: string;
  /** Optional image URL. */
  src?: string | null;
  /** Diameter in px. @default 40 */
  size?: number;
}

/** Person marker for advisors, KOLs, and team. */
export declare function Avatar(props: AvatarProps): JSX.Element;
