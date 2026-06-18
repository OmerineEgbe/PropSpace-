import { Property } from '../types';
import { EmptyState } from './EmptyState';
import { PropertyCard } from './PropertyCard';

export function PropertyGrid({ properties }: { properties: Property[] }) {
  if (!properties.length) {
    return <EmptyState title="No properties found" message="Try adjusting your search or filters." />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property._id} property={property} />
      ))}
    </div>
  );
}
