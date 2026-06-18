import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { NotificationToast } from '../components/NotificationToast';
import { PropertyForm } from '../components/PropertyForm';
import { getApiError } from '../services/api';
import { getProperty, updateProperty } from '../services/propertyService';
import { PropertyPayload } from '../types';

export function EditPropertyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValue, setInitialValue] = useState<PropertyPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    getProperty(id)
      .then((property) => setInitialValue({
        title: property.title,
        description: property.description,
        price: property.price,
        city: property.city,
        country: property.country,
        propertyType: property.propertyType,
        imageUrls: property.imageUrls
      }))
      .catch((err) => setError(getApiError(err)))
      .finally(() => setPageLoading(false));
  }, [id]);

  async function submit(payload: PropertyPayload) {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      await updateProperty(id, payload);
      setToast('Property updated successfully.');
      setTimeout(() => navigate('/dashboard/listings'), 500);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  }

  if (pageLoading) return <LoadingSpinner label="Loading property..." />;

  return (
    <section>
      <NotificationToast message={toast} onClose={() => setToast('')} />
      <h2 className="text-3xl font-extrabold text-secondary">Edit Property</h2>
      <p className="mt-2 text-slate-600">Update listing details and save changes.</p>
      {error ? <div className="my-5"><ErrorState message={error} /></div> : null}
      {initialValue ? (
        <div className="mt-6">
          <PropertyForm initialValue={initialValue} submitLabel="Save Changes" loading={loading} onCancel={() => navigate('/dashboard/listings')} onSubmit={submit} />
        </div>
      ) : null}
    </section>
  );
}
