import React from "react";

export interface DataColumn {
  key: string;
  label: React.ReactNode;
  align?: "left" | "center" | "right";
  /** Render this column in mono tabular figures. */
  mono?: boolean;
}

export interface DataTableProps extends React.HTMLAttributes<HTMLTableElement> {
  columns: DataColumn[];
  rows: Record<string, React.ReactNode>[];
  /** Key of a column to emphasize (accent + bold). */
  emphasizeCol?: string | null;
}

/** Clean comparison table with zebra rows and tabular numeric columns. */
export declare function DataTable(props: DataTableProps): JSX.Element;
