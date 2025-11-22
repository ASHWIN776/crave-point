export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      restaurants: {
        Row: {
          id: string
          name: string
          address: string
          city: string | null
          state: string | null
          postal_code: string | null
          country: string | null
          latitude: number
          longitude: number
          location: unknown | null
          phone: string | null
          website: string | null
          google_maps_url: string | null
          google_place_id: string | null
          cuisine_types: string[]
          price_level: number | null
          dietary_options: string[]
          meal_types: string[]
          accepts_reservations: boolean | null
          takes_large_groups: boolean | null
          max_party_size: number | null
          has_parking: boolean | null
          parking_type: string | null
          has_wifi: boolean | null
          has_outdoor_seating: boolean | null
          wheelchair_accessible: boolean | null
          accepts_credit_cards: boolean | null
          noise_level: string | null
          dress_code: string | null
          ambiance_tags: string[]
          good_for_working: boolean | null
          good_for_groups: boolean | null
          good_for_kids: boolean | null
          hours_json: Json | null
          is_open_now: boolean | null
          average_rating: number | null
          total_reviews: number | null
          google_rating: number | null
          google_review_count: number | null
          price_range_low: number | null
          price_range_high: number | null
          popularity_score: number | null
          avg_wait_time_minutes: number | null
          overview_embedding: number[] | null
          menu_embedding: number[] | null
          experience_embedding: number[] | null
          dietary_embedding: number[] | null
          overview_tokens: number | null
          menu_tokens: number | null
          experience_tokens: number | null
          dietary_tokens: number | null
          data_source: string | null
          created_at: string | null
          updated_at: string | null
          last_synced_at: string | null
          is_active: boolean | null
        }
        Insert: {
          id?: string
          name: string
          address: string
          city?: string | null
          state?: string | null
          postal_code?: string | null
          country?: string | null
          latitude: number
          longitude: number
          location?: unknown | null
          phone?: string | null
          website?: string | null
          google_maps_url?: string | null
          google_place_id?: string | null
          cuisine_types?: string[]
          price_level?: number | null
          dietary_options?: string[]
          meal_types?: string[]
          accepts_reservations?: boolean | null
          takes_large_groups?: boolean | null
          max_party_size?: number | null
          has_parking?: boolean | null
          parking_type?: string | null
          has_wifi?: boolean | null
          has_outdoor_seating?: boolean | null
          wheelchair_accessible?: boolean | null
          accepts_credit_cards?: boolean | null
          noise_level?: string | null
          dress_code?: string | null
          ambiance_tags?: string[]
          good_for_working?: boolean | null
          good_for_groups?: boolean | null
          good_for_kids?: boolean | null
          hours_json?: Json | null
          is_open_now?: boolean | null
          average_rating?: number | null
          total_reviews?: number | null
          google_rating?: number | null
          google_review_count?: number | null
          price_range_low?: number | null
          price_range_high?: number | null
          popularity_score?: number | null
          avg_wait_time_minutes?: number | null
          overview_embedding?: number[] | null
          menu_embedding?: number[] | null
          experience_embedding?: number[] | null
          dietary_embedding?: number[] | null
          overview_tokens?: number | null
          menu_tokens?: number | null
          experience_tokens?: number | null
          dietary_tokens?: number | null
          data_source?: string | null
          created_at?: string | null
          updated_at?: string | null
          last_synced_at?: string | null
          is_active?: boolean | null
        }
        Update: {
          id?: string
          name?: string
          address?: string
          city?: string | null
          state?: string | null
          postal_code?: string | null
          country?: string | null
          latitude?: number
          longitude?: number
          location?: unknown | null
          phone?: string | null
          website?: string | null
          google_maps_url?: string | null
          google_place_id?: string | null
          cuisine_types?: string[]
          price_level?: number | null
          dietary_options?: string[]
          meal_types?: string[]
          accepts_reservations?: boolean | null
          takes_large_groups?: boolean | null
          max_party_size?: number | null
          has_parking?: boolean | null
          parking_type?: string | null
          has_wifi?: boolean | null
          has_outdoor_seating?: boolean | null
          wheelchair_accessible?: boolean | null
          accepts_credit_cards?: boolean | null
          noise_level?: string | null
          dress_code?: string | null
          ambiance_tags?: string[]
          good_for_working?: boolean | null
          good_for_groups?: boolean | null
          good_for_kids?: boolean | null
          hours_json?: Json | null
          is_open_now?: boolean | null
          average_rating?: number | null
          total_reviews?: number | null
          google_rating?: number | null
          google_review_count?: number | null
          price_range_low?: number | null
          price_range_high?: number | null
          popularity_score?: number | null
          avg_wait_time_minutes?: number | null
          overview_embedding?: number[] | null
          menu_embedding?: number[] | null
          experience_embedding?: number[] | null
          dietary_embedding?: number[] | null
          overview_tokens?: number | null
          menu_tokens?: number | null
          experience_tokens?: number | null
          dietary_tokens?: number | null
          data_source?: string | null
          created_at?: string | null
          updated_at?: string | null
          last_synced_at?: string | null
          is_active?: boolean | null
        }
      }
      menu_items: {
        Row: {
          id: string
          restaurant_id: string
          name: string
          description: string | null
          category: string | null
          price_cents: number | null
          is_vegetarian: boolean | null
          is_vegan: boolean | null
          is_gluten_free: boolean | null
          is_dairy_free: boolean | null
          is_nut_free: boolean | null
          is_keto_friendly: boolean | null
          spice_level: number | null
          taste_tags: string[]
          ingredients: string[]
          allergens: string[]
          portion_size: string | null
          calories: number | null
          is_popular: boolean | null
          is_signature_dish: boolean | null
          embedding: number[] | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          restaurant_id: string
          name: string
          description?: string | null
          category?: string | null
          price_cents?: number | null
          is_vegetarian?: boolean | null
          is_vegan?: boolean | null
          is_gluten_free?: boolean | null
          is_dairy_free?: boolean | null
          is_nut_free?: boolean | null
          is_keto_friendly?: boolean | null
          spice_level?: number | null
          taste_tags?: string[]
          ingredients?: string[]
          allergens?: string[]
          portion_size?: string | null
          calories?: number | null
          is_popular?: boolean | null
          is_signature_dish?: boolean | null
          embedding?: number[] | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          restaurant_id?: string
          name?: string
          description?: string | null
          category?: string | null
          price_cents?: number | null
          is_vegetarian?: boolean | null
          is_vegan?: boolean | null
          is_gluten_free?: boolean | null
          is_dairy_free?: boolean | null
          is_nut_free?: boolean | null
          is_keto_friendly?: boolean | null
          spice_level?: number | null
          taste_tags?: string[]
          ingredients?: string[]
          allergens?: string[]
          portion_size?: string | null
          calories?: number | null
          is_popular?: boolean | null
          is_signature_dish?: boolean | null
          embedding?: number[] | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      reviews: {
        Row: {
          id: string
          restaurant_id: string
          source: string
          external_id: string | null
          author_name: string | null
          author_profile_url: string | null
          rating: number
          review_text: string | null
          review_date: string
          sentiment_score: number | null
          mentioned_topics: string[]
          food_quality_score: number | null
          service_quality_score: number | null
          ambiance_score: number | null
          value_score: number | null
          mentions_noise: boolean | null
          mentions_parking: boolean | null
          mentions_wait_time: boolean | null
          mentions_wifi: boolean | null
          mentions_date_night: boolean | null
          mentions_family_friendly: boolean | null
          mentions_work_friendly: boolean | null
          mentions_vegetarian: boolean | null
          mentions_large_groups: boolean | null
          embedding: number[] | null
          is_verified: boolean | null
          helpful_count: number | null
          created_at: string | null
        }
        Insert: {
          id?: string
          restaurant_id: string
          source: string
          external_id?: string | null
          author_name?: string | null
          author_profile_url?: string | null
          rating: number
          review_text?: string | null
          review_date: string
          sentiment_score?: number | null
          mentioned_topics?: string[]
          food_quality_score?: number | null
          service_quality_score?: number | null
          ambiance_score?: number | null
          value_score?: number | null
          mentions_noise?: boolean | null
          mentions_parking?: boolean | null
          mentions_wait_time?: boolean | null
          mentions_wifi?: boolean | null
          mentions_date_night?: boolean | null
          mentions_family_friendly?: boolean | null
          mentions_work_friendly?: boolean | null
          mentions_vegetarian?: boolean | null
          mentions_large_groups?: boolean | null
          embedding?: number[] | null
          is_verified?: boolean | null
          helpful_count?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          restaurant_id?: string
          source?: string
          external_id?: string | null
          author_name?: string | null
          author_profile_url?: string | null
          rating?: number
          review_text?: string | null
          review_date?: string
          sentiment_score?: number | null
          mentioned_topics?: string[]
          food_quality_score?: number | null
          service_quality_score?: number | null
          ambiance_score?: number | null
          value_score?: number | null
          mentions_noise?: boolean | null
          mentions_parking?: boolean | null
          mentions_wait_time?: boolean | null
          mentions_wifi?: boolean | null
          mentions_date_night?: boolean | null
          mentions_family_friendly?: boolean | null
          mentions_work_friendly?: boolean | null
          mentions_vegetarian?: boolean | null
          mentions_large_groups?: boolean | null
          embedding?: number[] | null
          is_verified?: boolean | null
          helpful_count?: number | null
          created_at?: string | null
        }
      }
      restaurant_images: {
        Row: {
          id: string
          restaurant_id: string
          image_url: string
          thumbnail_url: string | null
          image_type: string | null
          caption: string | null
          detected_objects: string[]
          ambiance_tags: string[]
          lighting_type: string | null
          appears_crowded: boolean | null
          detected_dishes: string[]
          plating_style: string | null
          embedding: number[] | null
          source: string | null
          uploaded_by: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          restaurant_id: string
          image_url: string
          thumbnail_url?: string | null
          image_type?: string | null
          caption?: string | null
          detected_objects?: string[]
          ambiance_tags?: string[]
          lighting_type?: string | null
          appears_crowded?: boolean | null
          detected_dishes?: string[]
          plating_style?: string | null
          embedding?: number[] | null
          source?: string | null
          uploaded_by?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          restaurant_id?: string
          image_url?: string
          thumbnail_url?: string | null
          image_type?: string | null
          caption?: string | null
          detected_objects?: string[]
          ambiance_tags?: string[]
          lighting_type?: string | null
          appears_crowded?: boolean | null
          detected_dishes?: string[]
          plating_style?: string | null
          embedding?: number[] | null
          source?: string | null
          uploaded_by?: string | null
          created_at?: string | null
        }
      }
    }
  }
}
