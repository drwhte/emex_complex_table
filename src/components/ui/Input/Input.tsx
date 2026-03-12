import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Input.module.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Accessible label (required for a11y) */
  label: string;
  /** Error message; when set, input shows error state */
  error?: string;
  /** Optional hint below the field */
  hint?: string;
  /** Hide the visible label (e.g. when used inside a labeled group); still use for aria-label */
  hideLabel?: boolean;
  /** Optional unit or suffix text (e.g. "USD") */
  suffix?: ReactNode;
}

export function Input({
  label,
  error,
  hint,
  hideLabel,
  suffix,
  id: idProp,
  className = '',
  ...rest
}: InputProps) {
  const id = idProp ?? `input-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <div className={[styles.wrapper, error ? styles.hasError : ''].filter(Boolean).join(' ')}>
      <label
        htmlFor={id}
        className={hideLabel ? styles.labelVisuallyHidden : styles.label}
      >
        {label}
      </label>
      <div className={styles.inputWrap}>
        <input
          id={id}
          className={[styles.input, className].filter(Boolean).join(' ')}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          {...rest}
        />
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </div>
      {error && (
        <span id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </span>
      )}
      {hint && !error && (
        <span id={`${id}-hint`} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
