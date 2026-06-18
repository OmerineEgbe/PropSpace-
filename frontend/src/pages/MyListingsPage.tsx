import { Edit, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { InputField } from '../components/InputField';
import { Modal } from '../components/Modal';
import { PropertyCard } from '../components/PropertyCard';
import { SkeletonGrid } from '../components/SkeletonGrid';
import { getApiError } from '../services/api';
import { deleteProperty, getMyListings } from '../services/propertyService';
import { Property, PropertyType } from '../types';

export function MyListingsPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [search, setSearch] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType | ''>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState<Property | null>(null);

  function loadListings() {
    setLoading(true);
    getMyListings({ search, propertyType })
      .then(setProperties)
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadListings();
  }, [search, propertyType]);

  async function confirmDelete() {
    if (!deleting) return;
    await deleteProperty(deleting._id);
    setDeleting(null);
    loadListings();
  }

  return (
    <section>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-secondary">My Listings</h2>
          <p className="mt-2 text-slate-600">Manage properties authored by your account.</p>
        </div>
        <Link to="/dashboard/properties/new"><Button>Add Property</Button></Link>
      </div>
      <div className="mb-6 grid gap-4 rounded-xl bg-white p-4 shadow-soft md:grid-cols-[1fr_220px]">
        <InputField label="Search Listings" value={search} onChange={(event) => setSearch(event.target.value)} />
        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-700">Filter Listings</span>
          <select className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-blue-100" value={propertyType} onChange={(event) => setPropertyType(event.target.value as PropertyType | '')}>
            <option value="">All</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Studio">Studio</option>
          </select>
        </label>
      </div>
      {error ? <ErrorState message={error} /> : null}
      {loading ? <SkeletonGrid /> : properties.length ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              actions={
                <div className="flex gap-2">
                  <Link to={`/dashboard/properties/${property._id}/edit`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-secondary hover:border-primary hover:text-primary">
                    <Edit className="h-4 w-4" /> Edit
                  </Link>
                  <button type="button" onClick={() => setDeleting(property)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700">
                    <Trash2 className="h-4 w-4" /> Delete
                  </button>
                </div>
              }
            />
          ))}
        </div>
      ) : <EmptyState title="No listings yet" message="Create your first property listing to start managing your portfolio." action={<Link to="/dashboard/properties/new"><Button>Add Property</Button></Link>} />}
      {deleting ? (
        <Modal title="Delete listing" onClose={() => setDeleting(null)}>
          <p className="text-sm text-slate-600">This permanently removes "{deleting.title}" from the marketplace.</p>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="danger" onClick={confirmDelete}>Delete</Button>
          </div>
        </Modal>
      ) : null}
    </section>
  );
}
