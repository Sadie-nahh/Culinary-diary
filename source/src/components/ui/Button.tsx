import React from 'react';
import { cn } from '../../lib/utils';
import { BUTTON } from '../../constants/ui';

export type ButtonVariant = 'primary' | 'secondary' | 'sage' | 'danger' | 'ghost' | 'dark';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children?: React.ReactNode;
}

// Component cấu hình hiển thị thẻ Nút bấm theo Design System
export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'flex items-center justify-center gap-2',
        BUTTON[variant],
        BUTTON.size[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
