export type ToastVariant = 'default' | 'success' | 'error' | 'info';

export interface ToastItem {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
}

class ToastStore {
  items = $state<ToastItem[]>([]);
  #nextId = 1;

  push(input: { title: string; description?: string; variant?: ToastVariant }) {
    const id = this.#nextId++;
    const item: ToastItem = {
      id,
      title: input.title,
      description: input.description,
      variant: input.variant ?? 'default'
    };
    this.items = [...this.items.slice(-3), item];
    if (typeof window !== 'undefined') {
      window.setTimeout(() => this.dismiss(id), 5200);
    }
    return id;
  }

  dismiss(id: number) {
    this.items = this.items.filter((item) => item.id !== id);
  }
}

export const toasts = new ToastStore();

export const toast = {
  success: (title: string, description?: string) => toasts.push({ title, description, variant: 'success' }),
  error: (title: string, description?: string) => toasts.push({ title, description, variant: 'error' }),
  info: (title: string, description?: string) => toasts.push({ title, description, variant: 'info' }),
  show: (title: string, description?: string) => toasts.push({ title, description })
};
