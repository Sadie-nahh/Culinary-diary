import React from 'react';
import { cn } from '../../lib/utils';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

// Component bọc đồng bộ cấu trúc trang
export default function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className={cn('flex flex-col h-full max-w-7xl mx-auto px-6 lg:px-12', className)}>
      {children}
    </div>
  );
}
