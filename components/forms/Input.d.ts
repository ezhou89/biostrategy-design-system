import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  invalid?: boolean;
}

/** Single-line text field with optional label and hint. */
export declare function Input(props: InputProps): JSX.Element;
