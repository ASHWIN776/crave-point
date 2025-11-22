import { Database } from "./database.types";


// Export database types
export type Restaurant = Database['public']['Tables']['restaurants']['Row'];
export type RestaurantInsert = Database['public']['Tables']['restaurants']['Insert'];
export type RestaurantUpdate = Database['public']['Tables']['restaurants']['Update'];

export type MenuItem = Database['public']['Tables']['menu_items']['Row'];
export type MenuItemInsert = Database['public']['Tables']['menu_items']['Insert'];

export type Review = Database['public']['Tables']['reviews']['Row'];
export type ReviewInsert = Database['public']['Tables']['reviews']['Insert'];

export type RestaurantImage = Database['public']['Tables']['restaurant_images']['Row'];

// Search filter types (extracted by LLM)
export interface SearchFilters {
  // Cuisine & Food
  cuisineTypes?: string[];
  dietaryOptions?: string[];
  mealTypes?: string[];

  // Price & Rating
  priceLevel?: {
    min?: number;
    max?: number;
  };
  minRating?: number;

  // Features & Amenities
  hasWifi?: boolean;
  hasParking?: boolean;
  hasOutdoorSeating?: boolean;
  wheelchairAccessible?: boolean;
  acceptsReservations?: boolean;
  takesLargeGroups?: boolean;

  // Ambiance
  noiseLevel?: 'quiet' | 'moderate' | 'loud';
  ambianceTags?: string[];
  goodForWorking?: boolean;
  goodForGroups?: boolean;
  goodForKids?: boolean;

  // Location & Distance
  location?: {
    latitude: number;
    longitude: number;
    maxDistanceMeters?: number;
  };

  // Hours
  isOpenNow?: boolean;

  // Semantic search query (for embedding)
  semanticQuery?: string;

  // Which embedding to use for search
  embeddingType?: 'overview' | 'menu' | 'experience' | 'dietary';
}

// Search result type
export interface RestaurantSearchResult extends Restaurant {
  distance_meters?: number;
  similarity_score?: number;
  rank_score?: number; // Combined score for final ranking
}

// API request/response types
export interface SearchRequest {
  query: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  maxDistanceMeters?: number;
  limit?: number;
}

export interface SearchResponse {
  results: RestaurantSearchResult[];
  filters: SearchFilters;
  totalResults: number;
  processingTimeMs: number;
}
