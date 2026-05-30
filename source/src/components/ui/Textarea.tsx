import React from 'react';
import { cn } from '../../lib/utils';
import { TEXTAREA } from '../../constants/ui';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

// Component cấu hình Ô nhập văn bản dài (Textarea)
const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error = false, className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        TEXTAREA.base,
        TEXTAREA.modal,
        error ? TEXTAREA.error : TEXTAREA.normal,
        className
      )}
      {...props}
    />
  )
);

Textarea.displayName = 'Textarea';
export default Textarea;
