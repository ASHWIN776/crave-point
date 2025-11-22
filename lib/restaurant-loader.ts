import fs from 'fs';
import path from 'path';
import { Restaurant } from './types';
import { parseMenuCSV, parseRestaurantDataCSV, parseRestaurantReviewsCSV } from './csv-parser';

const RESTAURANT_DATA_DIR = path.join(process.cwd(), 'public', 'restaurant-data');

export async function getAllRestaurantSlugs(): Promise<string[]> {
  try {
    const entries = fs.readdirSync(RESTAURANT_DATA_DIR, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
      .map((entry) => entry.name);
  } catch (error) {
    console.error('Error reading restaurant directory:', error);
    return [];
  }
}

export async function getRestaurant(slug: string): Promise<Restaurant | null> {
  try {
    const data = await parseRestaurantDataCSV(slug);
    if (!data) return null;

    const menu = await parseMenuCSV(slug);
    const reviews = await parseRestaurantReviewsCSV(slug);

    return {
      slug,
      data,
      menu,
      reviews,
    };
  } catch (error) {
    console.error(`Error loading restaurant ${slug}:`, error);
    return null;
  }
}

export async function getAllRestaurants(): Promise<Restaurant[]> {
  const slugs = await getAllRestaurantSlugs();
  const restaurants = await Promise.all(
    slugs.map((slug) => getRestaurant(slug))
  );
  return restaurants.filter((r): r is Restaurant => r !== null);
}
