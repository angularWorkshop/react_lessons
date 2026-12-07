import type { ComponentPropsWithoutRef, ReactElement } from 'react';

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  label: string;
  variant: 'primary' | 'secondary' | 'danger';
  size: 'sm' | 'md' | 'lg';
}

export function Button({
  label,
  variant,
  size,
  type = 'button',
  className,
  ...rest
}: ButtonProps): ReactElement {
  const classes = ['button', `button--${variant}`, `button--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button {...rest} className={classes} type={type}>
      {label}
    </button>
  );
}
