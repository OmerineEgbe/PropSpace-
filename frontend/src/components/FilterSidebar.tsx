import { PropertyQuery } from '../services/propertyService';
import { Button } from './Button';
import { InputField } from './InputField';

export function FilterSidebar({
  filters,
  onChange,
  onReset
}: {
  filters: PropertyQuery;
  onChange: (filters: PropertyQuery) => void;
  onReset: () => void;
}) {
  return (
    <aside className="rounded-xl bg-white p-5 shadow-soft">
      <h2 className="mb-4 text-lg font-bold text-secondary">Filters</h2>
      <div className="space-y-4">
        <InputField label="City" value={filters.city || ''} onChange={(event) => onChange({ ...filters, city: event.target.value })} />
        <InputField label="Minimum Price" type="number" min="0" value={filters.minPrice || ''} onChange={(event) => onChange({ ...filters, minPrice: event.target.value })} />
        <InputField label="Maximum Price" type="number" min="0" value={filters.maxPrice || ''} onChange={(event) => onChange({ ...filters, maxPrice: event.target.value })} />
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Property Type</span>
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-blue-100"
            value={filters.propertyType || ''}
            onChange={(event) => onChange({ ...filters, propertyType: event.target.value as PropertyQuery['propertyType'] })}
          >
            <option value="">Any</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Studio">Studio</option>
          </select>
        </label>
        <Button type="button" variant="ghost" className="w-full" onClick={onReset}>
          Reset
        </Button>
      </div>
    </aside>
  );
}
