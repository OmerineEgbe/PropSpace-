import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { ErrorState } from '../components/ErrorState';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getApiError } from '../services/api';
import { getProperty } from '../services/propertyService';
import { OwnerInfo, Property } from '../types';

export function PropertyDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getProperty(id)
      .then(setProperty)
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading property..." />;
  if (error) return <section className="mx-auto max-w-4xl px-4 py-10"><ErrorState message={error} /></section>;
  if (!property) return null;

  const owner = typeof property.authorId === 'string' ? null : (property.authorId as OwnerInfo);
  const images = property.imageUrls.length ? property.imageUrls : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80'];

  return (
    <>
      <div className="page-banner">
        <div className="page-banner-inner">
          <button
            onClick={() => navigate(-1)}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to listings
          </button>
          <h1 className="page-banner-title">{property.title}</h1>
          <p className="page-banner-sub flex items-center gap-1">
            <MapPin className="h-4 w-4" />{property.city}, {property.country}
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-3">
            <img src={images[0]} alt={property.title} className="h-[420px] w-full rounded-2xl object-cover shadow-soft" />
            <div className="grid grid-cols-3 gap-3">
              {images.slice(1, 4).map((image) => (
                <img key={image} src={image} alt="" className="h-28 w-full rounded-xl object-cover" />
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-soft">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-primary">{property.propertyType}</span>
            <p className="mt-4 text-4xl font-extrabold text-primary">${property.price.toLocaleString()}</p>
            <p className="mt-4 whitespace-pre-line text-slate-700">{property.description}</p>
            <div className="mt-8 rounded-2xl bg-slate-50 p-5">
              <h2 className="text-lg font-bold text-secondary">Owner Information</h2>
              <p className="mt-3 font-semibold text-slate-700">{owner?.username || 'Property owner'}</p>
              {owner?.email ? <p className="mt-2 flex items-center gap-2 text-sm text-slate-600"><Mail className="h-4 w-4" />{owner.email}</p> : null}
              {owner?.phoneNumber ? <p className="mt-2 flex items-center gap-2 text-sm text-slate-600"><Phone className="h-4 w-4" />{owner.phoneNumber}</p> : null}
              <a href={owner?.email ? `mailto:${owner.email}` : '#'} className="mt-5 block">
                <Button className="w-full">Contact Owner</Button>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Link to="/properties" className="text-sm font-semibold text-primary">← Back to all properties</Link>
        </div>
      </section>
    </>
  );
}

