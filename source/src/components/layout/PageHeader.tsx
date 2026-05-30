import React from 'react';
import { cn } from '../../lib/utils';
import { TEXT } from '../../constants/ui';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode; // Nút chức năng bên phải
  notification?: React.ReactNode; // Component thông báo toàn cục
  children?: React.ReactNode; // Nội dung phía dưới (bộ lọc, tab)
  className?: string;
}

// Component Header dùng chung cho toàn bộ dự án
export default function PageHeader({ title, subtitle, actions, notification, children, className }: PageHeaderProps) {
  return (
    <header className={cn('sticky top-0 z-20 bg-bg-main pt-4 pb-4', className)}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 min-h-[56px]">
        <div className="min-w-0 pl-14 lg:pl-0">
          <h1 className={cn(TEXT.pageTitle, 'truncate')}>{title}</h1>
          {subtitle && <p className={cn(TEXT.pageSubtitle, 'mt-0.5')}>{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">{actions}</div>}
      </div>
      {children && <div className="mt-4">{children}</div>}
      {notification}
    </header>
  );
}
