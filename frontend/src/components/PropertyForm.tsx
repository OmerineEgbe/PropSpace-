import { FormEvent, useMemo, useState } from 'react';
import { PropertyPayload, PropertyType } from '../types';
import { validateProperty } from '../validators/forms';
import { Button } from './Button';
import { InputField } from './InputField';

const blankPayload: PropertyPayload = {
  title: '',
  description: '',
  price: '',
  city: '',
  country: '',
  propertyType: 'Apartment',
  imageUrls: ['']
};

export function PropertyForm({
  initialValue,
  submitLabel,
  loading,
  onCancel,
  onSubmit
}: {
  initialValue?: PropertyPayload;
  submitLabel: string;
  loading?: boolean;
  onCancel?: () => void;
  onSubmit: (payload: PropertyPayload) => Promise<void> | void;
}) {
  const initial = useMemo(() => initialValue || blankPayload, [initialValue]);
  const [form, setForm] = useState<PropertyPayload>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function update<K extends keyof PropertyPayload>(key: K, value: PropertyPayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateProperty(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    await onSubmit({
      ...form,
      price: Number(form.price),
      imageUrls: form.imageUrls.map((url) => url.trim()).filter(Boolean)
    });
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-xl bg-white p-6 shadow-soft">
      <div className="grid gap-5 md:grid-cols-2">
        <InputField label="Title" value={form.title} error={errors.title} onChange={(event) => update('title', event.target.value)} />
        <InputField label="Price" type="number" min="1" value={form.price} error={errors.price} onChange={(event) => update('price', event.target.value)} />
        <InputField label="City" value={form.city} error={errors.city} onChange={(event) => update('city', event.target.value)} />
        <InputField label="Country" value={form.country} error={errors.country} onChange={(event) => update('country', event.target.value)} />
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">Property Type</span>
          <select
            value={form.propertyType}
            onChange={(event) => update('propertyType', event.target.value as PropertyType)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-blue-100"
          >
            <option>Apartment</option>
            <option>House</option>
            <option>Studio</option>
          </select>
        </label>
        <InputField
          label="Image URLs"
          value={form.imageUrls.join(', ')}
          error={errors.imageUrls}
          onChange={(event) => update('imageUrls', event.target.value.split(',').map((url) => url.trim()))}
          placeholder="https://example.com/image.jpg"
        />
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">Description</span>
        <textarea
          value={form.description}
          onChange={(event) => update('description', event.target.value)}
          rows={6}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-blue-100"
          aria-invalid={Boolean(errors.description)}
        />
        {errors.description ? <span className="mt-1 block text-sm text-red-600">{errors.description}</span> : null}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        {onCancel ? <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button> : null}
        <Button type="submit" loading={loading}>{submitLabel}</Button>
      </div>
    </form>
  );
}
