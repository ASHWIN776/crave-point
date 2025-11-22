import { createClient } from './server';
import { SearchFilters, RestaurantSearchResult } from './types';

/**
 * Search restaurants using SQL filters (step 2 of the search flow)
 * This applies structured filters to narrow down the restaurant set
 */
export async function searchRestaurantsByFilters(
  filters: SearchFilters,
  limit: number = 100
): Promise<RestaurantSearchResult[]> {
  const supabase = await createClient();

  let query = supabase
    .from('restaurants')
    .select('*')
    .eq('is_active', true);

  // Apply cuisine filters
  if (filters.cuisineTypes && filters.cuisineTypes.length > 0) {
    query = query.overlaps('cuisine_types', filters.cuisineTypes);
  }

  // Apply dietary filters
  if (filters.dietaryOptions && filters.dietaryOptions.length > 0) {
    query = query.overlaps('dietary_options', filters.dietaryOptions);
  }

  // Apply meal type filters
  if (filters.mealTypes && filters.mealTypes.length > 0) {
    query = query.overlaps('meal_types', filters.mealTypes);
  }

  // Apply price level filters
  if (filters.priceLevel) {
    if (filters.priceLevel.min) {
      query = query.gte('price_level', filters.priceLevel.min);
    }
    if (filters.priceLevel.max) {
      query = query.lte('price_level', filters.priceLevel.max);
    }
  }

  // Apply rating filter
  if (filters.minRating) {
    query = query.gte('average_rating', filters.minRating);
  }

  // Apply boolean feature filters
  if (filters.hasWifi) {
    query = query.eq('has_wifi', true);
  }
  if (filters.hasParking) {
    query = query.eq('has_parking', true);
  }
  if (filters.hasOutdoorSeating) {
    query = query.eq('has_outdoor_seating', true);
  }
  if (filters.wheelchairAccessible) {
    query = query.eq('wheelchair_accessible', true);
  }
  if (filters.acceptsReservations) {
    query = query.eq('accepts_reservations', true);
  }
  if (filters.takesLargeGroups) {
    query = query.eq('takes_large_groups', true);
  }

  // Apply ambiance filters
  if (filters.noiseLevel) {
    query = query.eq('noise_level', filters.noiseLevel);
  }
  if (filters.goodForWorking) {
    query = query.eq('good_for_working', true);
  }
  if (filters.goodForGroups) {
    query = query.eq('good_for_groups', true);
  }
  if (filters.goodForKids) {
    query = query.eq('good_for_kids', true);
  }
  if (filters.ambianceTags && filters.ambianceTags.length > 0) {
    query = query.overlaps('ambiance_tags', filters.ambianceTags);
  }

  // Apply open now filter
  if (filters.isOpenNow) {
    query = query.eq('is_open_now', true);
  }

  // Apply location filter if provided
  if (filters.location) {
    const { latitude, longitude, maxDistanceMeters = 5000 } = filters.location;

    // Use PostGIS distance query via RPC
    const { data, error } = await supabase.rpc('search_restaurants_nearby', {
      user_lat: latitude,
      user_lon: longitude,
      max_distance_meters: maxDistanceMeters,
      result_limit: limit,
    });

    if (error) {
      console.error('Error searching restaurants by location:', error);
      throw new Error('Failed to search restaurants by location');
    }

    return (data || []) as RestaurantSearchResult[];
  }

  // No location filter, execute the query
  const { data, error } = await query.limit(limit);

  if (error) {
    console.error('Error searching restaurants by filters:', error);
    throw new Error('Failed to search restaurants');
  }

  return (data || []) as RestaurantSearchResult[];
}

/**
 * Search restaurants using semantic similarity (step 3 of the search flow)
 * This performs vector similarity search on the filtered results
 */
export async function searchRestaurantsBySemantic(
  queryEmbedding: number[],
  embeddingType: 'overview' | 'menu' | 'experience' | 'dietary' = 'overview',
  restaurantIds?: string[],
  limit: number = 20
): Promise<RestaurantSearchResult[]> {
  const supabase = await createClient();

  // Determine which embedding column to use
  const embeddingColumn = `${embeddingType}_embedding`;

  // Build the query
  let query = supabase.rpc('match_restaurants', {
    query_embedding: queryEmbedding,
    embedding_type: embeddingType,
    match_threshold: 0.5, // Minimum similarity threshold
    match_count: limit,
    filter_ids: restaurantIds || null,
  });

  const { data, error } = await query;

  if (error) {
    console.error('Error searching restaurants by semantic similarity:', error);
    throw new Error('Failed to perform semantic search');
  }

  return (data || []) as RestaurantSearchResult[];
}

/**
 * Get a single restaurant by ID
 */
export async function getRestaurantById(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching restaurant:', error);
    return null;
  }

  return data;
}

/**
 * Get menu items for a restaurant
 */
export async function getMenuItemsByRestaurant(restaurantId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .order('category', { ascending: true });

  if (error) {
    console.error('Error fetching menu items:', error);
    return [];
  }

  return data;
}
