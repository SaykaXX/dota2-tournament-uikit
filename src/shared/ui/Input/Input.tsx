import React from 'react';
import cn from 'classnames';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  label,
  error,
  className,
  id,
  ...props
}) => {
  const isCheckbox = type === 'checkbox';

  return (
    <label
      htmlFor={id}
      className={cn(
        styles.wrapper,
        { [styles.checkboxWrapper]: isCheckbox },
        className
      )}
    >
      <input
        id={id}
        type={type}
        className={cn(
          isCheckbox ? styles.checkbox : styles.input,
          { [styles.hasError]: Boolean(error) }
        )}
        {...props}
      />
      {label && <span className={styles.label}>{label}</span>}
      {error && !isCheckbox && <span className={styles.error}>{error}</span>}
    </label>
  );
};
