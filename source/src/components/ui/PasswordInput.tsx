import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Input, { InputProps, InputVariant } from './Input';
import { cn } from '../../lib/utils';

interface PasswordInputProps extends Omit<InputProps, 'type'> {
  variant?: InputVariant;
}

// Component ô nhập mật khẩu có nút hiện/ẩn (Eye Toggle)
const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ variant = 'auth', error = false, className, ...props }, ref) => {
    const [show, setShow] = useState(false);
    return (
      <div className="relative">
        <Input
          ref={ref}
          type={show ? 'text' : 'password'}
          variant={variant}
          error={error}
          className={cn('pr-12', className)}
          {...props}
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShow(s => !s)}
          aria-label={show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-text-sub hover:text-dusty-rose transition-colors focus:outline-none"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
export default PasswordInput;
