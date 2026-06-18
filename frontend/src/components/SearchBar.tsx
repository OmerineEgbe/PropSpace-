import { Search } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Button } from './Button';

export function SearchBar({
  initialValue = '',
  placeholder = 'Search by city or keyword',
  onSearch
}: {
  initialValue?: string;
  placeholder?: string;
  onSearch: (value: string) => void;
}) {
  const [value, setValue] = useState(initialValue);

  function submit(event: FormEvent) {
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 rounded-xl bg-white p-3 shadow-soft sm:flex-row">
      <label className="relative flex-1">
        <span className="sr-only">Search</span>
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          className="h-12 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-blue-100"
        />
      </label>
      <Button type="submit">Search</Button>
    </form>
  );
}
