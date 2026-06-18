import { Building2 } from 'lucide-react';
import { ReactNode } from 'react';

export function EmptyState({ title, message, action }: { title: string; message: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <Building2 className="mx-auto mb-4 h-12 w-12 text-primary" aria-hidden="true" />
      <h2 className="text-xl font-bold text-secondary">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{message}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
