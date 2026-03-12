import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  /** Optional icon before label */
  leftIcon?: ReactNode;
  /** Optional icon after label */
  rightIcon?: ReactNode;
}

export function Button({
  variant = 'primary',
  children,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classNames = [
    styles.button,
    styles[variant],
    disabled ? styles.disabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled}
      {...rest}
    >
      {leftIcon && <span className={styles.iconLeft} aria-hidden>{leftIcon}</span>}
      {children}
      {rightIcon && <span className={styles.iconRight} aria-hidden>{rightIcon}</span>}
    </button>
  );
}
