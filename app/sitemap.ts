import type { MetadataRoute } from 'next';

const BASE_URL = 'https://arcpairacademy.in';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/` },
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/contact` },
    { url: `${BASE_URL}/courses` },
    { url: `${BASE_URL}/get-started` },
    { url: `${BASE_URL}/internships` },
    { url: `${BASE_URL}/privacy` },
    { url: `${BASE_URL}/projects` },
    { url: `${BASE_URL}/refund` },
    { url: `${BASE_URL}/terms` },
    { url: `${BASE_URL}/verify` },
  ];
}
