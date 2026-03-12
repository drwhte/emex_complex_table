import type { ReactNode, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import styles from './Table.module.css';

export interface TableProps {
  children: ReactNode;
  /** Accessible caption (recommended for screen readers) */
  'aria-label'?: string;
  /** Optional visible caption */
  caption?: string;
}

export function Table({ children, 'aria-label': ariaLabel, caption }: TableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table} aria-label={ariaLabel}>
        {caption && <caption className={styles.caption}>{caption}</caption>}
        {children}
      </table>
    </div>
  );
}

export interface TableHeadProps {
  children: ReactNode;
}

export function TableHead({ children }: TableHeadProps) {
  return <thead className={styles.thead}>{children}</thead>;
}

export interface TableBodyProps {
  children: ReactNode;
}

export function TableBody({ children }: TableBodyProps) {
  return <tbody className={styles.tbody}>{children}</tbody>;
}

export interface TableRowProps {
  children: ReactNode;
  /** Optional row click handler */
  onClick?: () => void;
  /** Whether row is interactive (e.g. clickable) */
  interactive?: boolean;
}

export function TableRow({ children, onClick, interactive }: TableRowProps) {
  return (
    <tr
      className={[styles.tr, interactive || onClick ? styles.interactive : ''].filter(Boolean).join(' ')}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {children}
    </tr>
  );
}

export interface TableHeaderCellProps extends ThHTMLAttributes<HTMLTableCellElement> {
  children: ReactNode;
}

export function TableHeaderCell({ children, className = '', ...rest }: TableHeaderCellProps) {
  return (
    <th className={[styles.th, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </th>
  );
}

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  children: ReactNode;
}

export function TableCell({ children, className = '', ...rest }: TableCellProps) {
  return (
    <td className={[styles.td, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </td>
  );
}
