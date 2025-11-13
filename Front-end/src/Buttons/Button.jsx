
import React from 'react';
import styles from './Button.module.css';
import clsx from 'clsx'; // Optional helper for merging classes

const Button = ({ children, onClick, variant = 'primary', className }) => {
  return (
    <button
      className={clsx(styles.button, styles[variant], className)}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
