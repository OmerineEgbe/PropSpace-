import { PropertyPayload } from '../types';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const urlPattern = /^https?:\/\/.+\..+/i;

export function isStrongPassword(value: string) {
  return value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value);
}

export function validateEmail(value: string) {
  return emailPattern.test(value.trim());
}

export function validateUrl(value: string) {
  return urlPattern.test(value.trim());
}

export function validateProperty(payload: PropertyPayload) {
  const errors: Record<string, string> = {};
  if (!payload.title.trim()) errors.title = 'Title is required.';
  if (!payload.description.trim()) errors.description = 'Description is required.';
  if (!Number(payload.price) || Number(payload.price) <= 0) errors.price = 'Price must be positive.';
  if (!payload.city.trim()) errors.city = 'City is required.';
  if (!payload.country.trim()) errors.country = 'Country is required.';
  if (!payload.imageUrls.length || payload.imageUrls.some((url) => !validateUrl(url))) {
    errors.imageUrls = 'Add at least one valid image URL.';
  }
  return errors;
}
