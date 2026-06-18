import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Property } from '../types';
import { Button } from './Button';

export function PropertyCard({
  property,
  actions
}: {
  property: Property;
  actions?: React.ReactNode;
}) {
  const image = property.imageUrls[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80';
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
      <img src={image} alt={property.title} className="h-56 w-full object-cover" />
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-primary">{property.propertyType}</span>
          <span className="text-lg font-extrabold text-secondary">${property.price.toLocaleString()}</span>
        </div>
        <h3 className="line-clamp-2 text-lg font-bold text-secondary">{property.title}</h3>
        <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {property.city}, {property.country}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Link
            to={`/properties/${property._id}`}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-secondary shadow-sm transition hover:border-primary hover:text-primary"
          >
            View Details
          </Link>
          {actions}
        </div>
      </div>
    </article>
  );
}
