export interface DsButtonProps {
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  children?: React.ReactNode;
}

import React from 'react';
import { defineCustomElements } from '@repo/stencil-library/loader';

defineCustomElements();

export const DsButton: React.FC<DsButtonProps> = ({ variant = 'primary', disabled = false, children }) => {
  return React.createElement('ds-button', { variant, disabled }, children);
};
