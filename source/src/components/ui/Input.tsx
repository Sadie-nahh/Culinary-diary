import React from 'react';
import { cn } from '../../lib/utils';
import { INPUT } from '../../constants/ui';

export type InputVariant = 'auth' | 'modal' | 'page' | 'search';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  variant?: InputVariant;
  type?: React.HTMLInputTypeAttribute | string;
}

// Component ô nhập liệu (Input) dùng chung toàn app
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error = false, variant = 'auth', className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        INPUT.base,
        INPUT[variant],
        error ? INPUT.error : INPUT.normal,
        className
      )}
      {...props}
    />
  )
);

Input.displayName = 'Input';
export default Input;
