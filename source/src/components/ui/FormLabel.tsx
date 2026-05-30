import React from 'react';
import { cn } from '../../lib/utils';
import { TEXT } from '../../constants/ui';

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  dot?: 'rose' | 'green' | 'brown';
  className?: string;
  htmlFor?: string;
}

const DOT_COLOR = {
  rose:  'bg-dusty-rose',
  green: 'bg-sage-green',
  brown: 'bg-coffee-brown',
};

// Nhãn cho trường nhập liệu
export default function FormLabel({ children, dot, htmlFor, className, ...props }: FormLabelProps) {
  if (dot) {
    return (
      <label
        htmlFor={htmlFor}
        className={cn(TEXT.labelModal, 'mb-2', className)}
        {...props}
      >
        <span className={cn('w-2 h-2 rounded-full shrink-0', DOT_COLOR[dot])} />
        {children}
      </label>
    );
  }
  return (
    <label
      htmlFor={htmlFor}
      className={cn(TEXT.label, 'block mb-1.5 ml-1', className)}
      {...props}
    >
      {children}
    </label>
  );
}
