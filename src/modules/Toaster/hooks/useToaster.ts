import { useContext } from 'react';
import { ToasterContext } from '../providers/ToasterProvider';
import { ToastStatus, ToastType } from '../types/types';


const useToaster = () => {
  
  const { toasts, setToast } = useContext(ToasterContext);
  
  const addToast = (message: string, type: ToastType) => {
    const id = Math.random().toString(36).substring(2, 9);
    const status: ToastStatus = 'pending'
    setToast((prev) => [...prev, { id, message, type, status }]);

    const timer = setTimeout(() => dismissToast(id), 5000);
    return () => clearTimeout(timer);
  };

  const dismissToast = (id: string) => {
    setToast((prev) => prev.filter((toast) => toast.id !== id));
  };

  return {
    toasts,
    addToast,
    dismissToast,
  };
};

export default useToaster;
