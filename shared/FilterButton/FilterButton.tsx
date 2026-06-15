import { ReactNode } from 'react';
import { tv } from 'tailwind-variants/lite';
import styles from './FilterButton.module.scss';

const button = tv({
  base: styles.btn,

  variants: {
    variant: {
      default: '',
      danger: styles._danger,
    },
    size: {
      sm: styles._sm,
      md: styles._md,
      lg: styles._lg,
    },
    disabled: {
      true: styles._disabled,
    },
  },

  compoundVariants: [
    {
      variant: 'danger',
      size: 'lg',
      class: styles._dangerLg,
    },
  ],

  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant: 'default' | 'danger';
  size?: 'lg' | 'sm' | 'md';
  disabled?: boolean;
}

export default function FilterButton({
  variant,
  size,
  children,
  onClick,
  disabled,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={button({ variant, size, disabled })}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
