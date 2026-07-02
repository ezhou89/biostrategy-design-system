import React from "react";

export interface SelectOption { value: string; label: React.ReactNode; }

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: React.ReactNode;
  options: (SelectOption | string)[];
}

/** Styled dropdown select. */
export declare function Select(props: SelectProps): JSX.Element;
