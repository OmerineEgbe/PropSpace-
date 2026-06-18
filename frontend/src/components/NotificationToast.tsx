import { CheckCircle2, X } from 'lucide-react';

export function NotificationToast({ message, onClose }: { message: string; onClose: () => void }) {
  if (!message) return null;
  return (
    <div className="fixed right-4 top-4 z-50 flex max-w-sm items-center gap-3 rounded-lg bg-secondary px-4 py-3 text-white shadow-soft">
      <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" />
      <p className="text-sm font-medium">{message}</p>
      <button type="button" onClick={onClose} className="ml-auto rounded p-1 hover:bg-white/10" aria-label="Close notification">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
