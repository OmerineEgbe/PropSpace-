export type PropertyType = 'Apartment' | 'House' | 'Studio';

export interface User {
  id: string;
  username: string;
  email: string;
  phoneNumber?: string;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface OwnerInfo {
  _id?: string;
  username: string;
  email: string;
  phoneNumber?: string;
  avatar?: string;
}

export interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  city: string;
  country: string;
  propertyType: PropertyType;
  imageUrls: string[];
  authorId: OwnerInfo | string;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyPayload {
  title: string;
  description: string;
  price: number | string;
  city: string;
  country: string;
  propertyType: PropertyType;
  imageUrls: string[];
}

export interface PaginatedProperties {
  items: Property[];
  total: number;
  page: number;
  pages: number;
  limit: number;
}

export interface DashboardStats {
  totalListings: number;
  activeListings: number;
  propertiesSold: number;
  recentActivities: number;
}
