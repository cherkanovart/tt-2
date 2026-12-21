import { createElement, useId } from 'react';
import styles from './text-field.module.scss';
import type { TextFieldProps } from './text-field.types';

export function TextField({
  as = 'input',
  label,
  error,
  id,
  className,
  'aria-describedby': describedBy,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = error ? `${fieldId}-error` : undefined;
  const control = createElement(as, {
    ...props,
    id: fieldId,
    className: [styles.textField__control, className].filter(Boolean).join(' '),
    'aria-invalid': error ? true : props['aria-invalid'],
    'aria-describedby':
      [describedBy, errorId].filter(Boolean).join(' ') || undefined,
  });

  return (
    <div className={styles.textField}>
      <label htmlFor={fieldId}>{label}</label>
      {control}
      {error && (
        <span id={errorId} className={styles.textField__error}>
          {error}
        </span>
      )}
    </div>
  );
}
