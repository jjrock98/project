import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImage } from '../types';

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'your-project-id',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: SanityImage) {
  return builder.image(source);
}

export const PRODUCTS_QUERY = `*[_type == "product"] | order(_createdAt desc) {
  _id,
  name,
  description,
  stock,
  priceDozen,
  priceHalfDozen,
  colors,
  images,
  byOrder,
  whatsappMessage
}`;

export const CONTACT_QUERY = `*[_type == "contactInfo"][0] {
  address,
  whatsappNumber,
  description,
  mapsEmbedUrl
}`;
