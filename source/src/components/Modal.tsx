import React from 'react';

import { cn } from '@/src/lib/utils';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-text-main/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className={cn(
        "relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl border border-dusty-rose/10 overflow-hidden flex flex-col max-h-[90vh] theme-isolated-light",
        className
      )}>
        <div className="px-6 py-4 border-b border-dusty-rose/20 flex items-center justify-between bg-bg-card/30">
          <h2 className="text-xl font-bold text-text-main">{title}</h2>
        </div>
        <div className="flex-1 overflow-y-auto w-full">
          {children}
        </div>
      </div>
    </div>
  );
}
