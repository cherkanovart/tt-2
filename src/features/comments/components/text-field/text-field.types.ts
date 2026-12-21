import type { ComponentPropsWithRef } from 'react';

export type TextFieldProps = {
  label: string;
  error?: string;
} & (
  | ({ as?: 'input' } & ComponentPropsWithRef<'input'>)
  | ({ as: 'textarea' } & ComponentPropsWithRef<'textarea'>)
);
