import React from 'react';
import { cn } from '../../lib/utils';
import { SELECT } from '../../constants/ui';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  children: React.ReactNode;
}

// Component trình đơn thả xuống (Select) dùng chung toàn app
const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ error = false, className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        SELECT.base,
        SELECT.modal,
        error ? SELECT.error : SELECT.normal,
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);

Select.displayName = 'Select';
export default Select;
