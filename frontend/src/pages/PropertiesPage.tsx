import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { FilterSidebar } from '../components/FilterSidebar';
import { Pagination } from '../components/Pagination';
import { PropertyGrid } from '../components/PropertyGrid';
import { SearchBar } from '../components/SearchBar';
import { SkeletonGrid } from '../components/SkeletonGrid';
import { getApiError } from '../services/api';
import { listProperties, PropertyQuery } from '../services/propertyService';
import { PaginatedProperties } from '../types';

export function PropertiesPage() {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState<PropertyQuery>({
    search: params.get('search') || '',
    city: params.get('city') || '',
    minPrice: params.get('minPrice') || '',
    maxPrice: params.get('maxPrice') || '',
    propertyType: (params.get('propertyType') as PropertyQuery['propertyType']) || '',
    page: Number(params.get('page') || 1)
  });
  const [data, setData] = useState<PaginatedProperties | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const nextParams = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
    setParams(nextParams as Record<string, string>, { replace: true });
    setLoading(true);
    setError('');
    listProperties(filters, controller.signal)
      .then(setData)
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setError(getApiError(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [filters, setParams]);

  return (
    <>
      {/* Page banner */}
      <div className="page-banner">
        <div className="page-banner-inner">
          <h1 className="page-banner-title">Properties</h1>
          <p className="page-banner-sub">Search and filter available property listings.</p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <SearchBar initialValue={filters.search} onSearch={(search) => setFilters((current) => ({ ...current, search, page: 1 }))} />
        </div>
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <FilterSidebar filters={filters} onChange={(next) => setFilters({ ...next, page: 1 })} onReset={() => setFilters({ page: 1 })} />
          <div>
            {error ? <ErrorState message={error} /> : null}
            {loading ? <SkeletonGrid /> : data ? <PropertyGrid properties={data.items} /> : null}
            {data && !loading ? <Pagination page={data.page} pages={data.pages} onPageChange={(page) => setFilters((current) => ({ ...current, page }))} /> : null}
          </div>
        </div>
      </section>
    </>
  );
}

