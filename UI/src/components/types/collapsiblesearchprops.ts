import React from 'react';
import type { InputHTMLAttributes } from 'react';

export interface CollapsibleSearchProps extends InputHTMLAttributes<HTMLInputElement> {
  defaultState?: boolean;
  className?: string;
  buttonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
}