import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { NotificationState, NotificationType } from '../types/index';

interface NotificationContextProps {
  notification: NotificationState;
  showNotification: (message: string, type: NotificationType) => void;
  hideNotification: () => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);

const INITIAL: NotificationState = { message: '', type: 'success', isVisible: false };

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notification, setNotification] = useState<NotificationState>(INITIAL);

  const showNotification = useCallback((message: string, type: NotificationType) => {
    setNotification({ message, type, isVisible: true });
  }, []);

  const hideNotification = useCallback(() => {
    setNotification(prev => ({ ...prev, isVisible: false }));
  }, []);

  return (
    <NotificationContext.Provider value={{ notification, showNotification, hideNotification }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useGlobalNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useGlobalNotification must be used within a NotificationProvider');
  }
  return context;
}
