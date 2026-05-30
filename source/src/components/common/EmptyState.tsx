import React from 'react';
import { cn } from '../../lib/utils';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

// Component hiển thị thông báo danh sách trống
export default function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'text-center py-16 bg-white rounded-3xl border border-dashed border-dusty-rose/30',
        className
      )}
    >
      <div className="w-16 h-16 bg-bg-main rounded-full flex items-center justify-center mx-auto mb-4 text-dusty-rose/40">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-text-main mb-1">{title}</h3>
      {description && (
        <p className="text-text-sub text-sm font-medium max-w-xs mx-auto">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
