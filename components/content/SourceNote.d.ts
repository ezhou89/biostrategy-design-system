import React from "react";

export interface SourceNoteProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Leading label. @default "Source" */
  label?: string;
}

/** The small mono citation / methodology line that footers a data slide. */
export declare function SourceNote(props: SourceNoteProps): JSX.Element;
