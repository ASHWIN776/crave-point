import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';
import { MenuItem, RestaurantData, RestaurantReview } from './types';

export async function parseCSV<T>(filePath: string): Promise<T[]> {
  const fileContent = fs.readFileSync(filePath, 'utf-8');

  return new Promise((resolve, reject) => {
    Papa.parse<T>(fileContent, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: (error: Error) => {
        reject(error);
      },
    });
  });
}

export async function parseMenuCSV(restaurantSlug: string): Promise<MenuItem[]> {
  const filePath = path.join(process.cwd(), 'public', 'restaurant-data', restaurantSlug, 'menu.csv');
  return parseCSV<MenuItem>(filePath);
}

export async function parseRestaurantDataCSV(restaurantSlug: string): Promise<RestaurantData | null> {
  const filePath = path.join(process.cwd(), 'public', 'restaurant-data', restaurantSlug, 'restaurant_data.csv');
  const data = await parseCSV<RestaurantData>(filePath);
  return data.length > 0 ? data[0] : null;
}

export async function parseRestaurantReviewsCSV(restaurantSlug: string): Promise<RestaurantReview[]> {
  const filePath = path.join(process.cwd(), 'public', 'restaurant-data', restaurantSlug, 'restaurant_review.csv');
  return parseCSV<RestaurantReview>(filePath);
}
