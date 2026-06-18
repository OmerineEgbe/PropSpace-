import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NotificationToast } from '../components/NotificationToast';
import { PropertyForm } from '../components/PropertyForm';
import { getApiError } from '../services/api';
import { createProperty } from '../services/propertyService';
import { PropertyPayload } from '../types';
import { ErrorState } from '../components/ErrorState';

export function CreatePropertyPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');

  async function submit(payload: PropertyPayload) {
    setLoading(true);
    setError('');
    try {
      await createProperty(payload);
      setToast('Property created successfully.');
      setTimeout(() => navigate('/dashboard/listings'), 500);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <NotificationToast message={toast} onClose={() => setToast('')} />
      <h2 className="text-3xl font-extrabold text-secondary">Add Property</h2>
      <p className="mt-2 text-slate-600">Create a listing with complete property details.</p>
      {error ? <div className="my-5"><ErrorState message={error} /></div> : null}
      <div className="mt-6">
        <PropertyForm submitLabel="Create Property" loading={loading} onSubmit={submit} />
      </div>
    </section>
  );
}
