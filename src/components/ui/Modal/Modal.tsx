import type { ReactNode } from 'react';
import { useEffect, useCallback } from 'react';
import styles from './Modal.module.css';

export interface ModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Called when the modal should close (e.g. overlay click, Escape) */
  onClose: () => void;
  /** Modal title (optional; can use children for custom header) */
  title?: string;
  /** Modal content */
  children: ReactNode;
  /** Optional footer (e.g. actions) */
  footer?: ReactNode;
  /** Optional aria-label for the dialog (recommended if title is not descriptive) */
  'aria-label'?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  'aria-label': ariaLabel,
}: ModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="presentation"
      aria-hidden
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        aria-label={!title ? ariaLabel : undefined}
        className={styles.dialog}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className={styles.header}>
            <h2 id="modal-title" className={styles.title}>
              {title}
            </h2>
          </div>
        )}
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}
