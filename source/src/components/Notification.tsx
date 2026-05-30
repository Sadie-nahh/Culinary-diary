import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface NotificationProps {
  message: string;
  type: 'success' | 'error' | 'delete';
  onClose: () => void;
  isVisible: boolean;
  isSidebarCollapsed?: boolean;
}

export default function Notification({ message, type, onClose, isVisible, isSidebarCollapsed }: NotificationProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const styles = {
    success: "bg-white border-sage-green/30 text-sage-green shadow-[0_0_20px_rgba(127,151,120,0.3)]",
    error: "bg-white border-red-200 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]",
    delete: "bg-white border-red-200 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]"
  };

  const icons = {
    success: <CheckCircle2 size={16} />,
    error: <AlertCircle size={16} />,
    delete: <AlertCircle size={16} />
  };

  return (
    <div className={cn(
      "fixed top-1 sm:top-2 left-1/2 -translate-x-1/2 z-[9999] animate-in fade-in slide-in-from-top-1 duration-500",
      "flex items-center gap-2 px-3 py-2 rounded-2xl border backdrop-blur-md bg-white/90",
      "max-w-[300px] min-w-[200px] transition-all duration-300 ease-in-out",
      isSidebarCollapsed ? "lg:ml-12" : "lg:ml-32",
      styles[type]
    )}>
      <div className="shrink-0">
        {icons[type]}
      </div>
      <p className="text-[11px] font-black tracking-tight flex-1">{message}</p>
      <button 
        onClick={onClose}
        className="p-1 hover:bg-black/5 rounded-lg transition-colors shrink-0"
      >
        <X size={14} />
      </button>
    </div>
  );
}
