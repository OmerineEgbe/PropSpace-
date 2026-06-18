import { Building2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-2 font-bold text-secondary">
          <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
          PropSpace
        </div>
        <p>Real-time property listings for rent and sale.</p>
      </div>
    </footer>
  );
}
