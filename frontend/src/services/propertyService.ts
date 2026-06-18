import { DashboardStats, PaginatedProperties, Property, PropertyPayload, PropertyType } from '../types';
import { api } from './api';

export interface PropertyQuery {
  search?: string;
  city?: string;
  minPrice?: string;
  maxPrice?: string;
  propertyType?: PropertyType | '';
  page?: number;
}

export function listProperties(query: PropertyQuery = {}, signal?: AbortSignal) {
  return api.get<{ data: PaginatedProperties }>('/properties', { params: query, signal }).then((res) => res.data.data);
}

export function getProperty(id: string) {
  return api.get<{ data: { property: Property } }>(`/properties/${id}`).then((res) => res.data.data.property);
}

export function getMyListings(query: Pick<PropertyQuery, 'search' | 'propertyType'> = {}) {
  return api
    .get<{ data: { properties: Property[] } }>('/properties/my-listings', { params: query })
    .then((res) => res.data.data.properties);
}

export function createProperty(payload: PropertyPayload) {
  return api.post<{ data: { property: Property } }>('/properties', payload).then((res) => res.data.data.property);
}

export function updateProperty(id: string, payload: PropertyPayload) {
  return api.put<{ data: { property: Property } }>(`/properties/${id}`, payload).then((res) => res.data.data.property);
}

export function deleteProperty(id: string) {
  return api.delete(`/properties/${id}`);
}

export function getDashboardStats() {
  return api.get<{ data: { stats: DashboardStats } }>('/properties/dashboard/stats').then((res) => res.data.data.stats);
}
