

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export type ToastStatus = 'pending' | 'loading' | 'completed'

export type Toast = {
  id: string;
  message: string;
  type: ToastType;
  status: ToastStatus;
}