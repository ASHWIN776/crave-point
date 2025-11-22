export interface MenuItem {
  name: string;
  name_english: string;
  category: string;
  price: string;
  description: string;
  ingredients: string;
  portion_size: string;
  is_vegetarian: string;
  is_vegan: string;
  is_gluten_free: string;
  allergens: string;
  spice_level: string;
}

export interface RestaurantData {
  name: string;
  name_english: string;
  address: string;
  phone: string;
  website: string;
  google_maps_url: string;
  price_level: string;
  price_range_low: string;
  price_range_high: string;
  cuisine_types: string;
  dietary_options: string;
  meal_types: string;
  accepts_reservations: string;
  has_parking: string;
  has_wifi: string;
  noise_level: string;
  opens_at: string;
  closes_at: string;
  open_days: string;
  average_rating: string;
  total_reviews: string;
  dine_in: string;
  delivery: string;
  takeout: string;
  outdoor_seating: string;
  serves_alcohol: string;
  atmosphere: string;
  good_for_kids: string;
  usually_has_wait: string;
}

export interface RestaurantReview {
  author_name: string;
  rating: string;
  review_date: string;
  review_text: string;
  sentiment_score: string;
  mentioned_topics: string;
  food_quality_score: string;
  service_quality_score: string;
  ambiance_score: string;
  value_score: string;
  mentions_noise: string;
  mentions_parking: string;
  mentions_wait_time: string;
  mentions_wifi: string;
  mentions_date_night: string;
  mentions_family_friendly: string;
  mentions_work_friendly: string;
}

export interface Restaurant {
  slug: string;
  data: RestaurantData;
  menu: MenuItem[];
  reviews: RestaurantReview[];
}
