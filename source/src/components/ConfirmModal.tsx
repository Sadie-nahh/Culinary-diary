
import { AlertTriangle} from 'lucide-react';
import Modal from './Modal';
import Button, { ButtonVariant } from './ui/Button';
import { useLanguage } from '../contexts/LanguageContext';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  confirmVariant?: ButtonVariant;
}

export default function ConfirmModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmText,
  confirmVariant = 'danger'
}: ConfirmModalProps) {
  const { language } = useLanguage();
  const finalConfirmText = confirmText || (language === 'vi' ? 'Xác nhận' : 'Confirm');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} className="max-w-sm">
      <div className="text-center py-6 px-6 md:px-8">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 animate-bounce">
            <AlertTriangle size={32} strokeWidth={2.5} />
          </div>
        </div>
        
        <p className="text-text-main font-black text-lg leading-relaxed mb-8 px-4">
          {message}
        </p>
        
        <div className="flex justify-end gap-3 mt-6">
          <Button variant="dark" size="xs" onClick={onClose}>
            {language === 'vi' ? 'Hủy' : 'Cancel'}
          </Button>
          <Button variant={confirmVariant} size="xs" onClick={onConfirm}>
            {finalConfirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
