import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';

export function Pagination({ page, pages, onPageChange }: { page: number; pages: number; onPageChange: (page: number) => void }) {
  if (pages <= 1) return null;
  return (
    <div className="mt-8 flex items-center justify-center gap-3">
      <Button variant="ghost" onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
        <ChevronLeft className="h-4 w-4" /> Previous
      </Button>
      <span className="text-sm font-semibold text-slate-600">
        Page {page} of {pages}
      </span>
      <Button variant="ghost" onClick={() => onPageChange(page + 1)} disabled={page >= pages}>
        Next <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
