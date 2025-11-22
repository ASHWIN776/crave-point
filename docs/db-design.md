-- =============================================
-- EXTENSIONS
-- =============================================
-- Enable pgvector for embeddings
CREATE EXTENSION IF NOT EXISTS vector;

-- Enable PostGIS for geospatial queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- =============================================
-- MAIN TABLES
-- =============================================

-- Core restaurant information
CREATE TABLE restaurants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Basic Info
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100),
    state VARCHAR(50),
    postal_code VARCHAR(20),
    country VARCHAR(50) DEFAULT 'USA',
    
    -- Location (for proximity search)
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    location GEOGRAPHY(POINT, 4326), -- PostGIS point for efficient geo queries
    
    -- Contact & Links
    phone VARCHAR(20),
    website TEXT,
    google_maps_url TEXT,
    google_place_id VARCHAR(255) UNIQUE,
    
    -- Filterable Attributes (extracted during ingestion)
    cuisine_types TEXT[] DEFAULT '{}',
    price_level INTEGER CHECK (price_level BETWEEN 1 AND 4), -- $ to $$$$
    dietary_options TEXT[] DEFAULT '{}', -- ['vegetarian', 'vegan', 'gluten-free']
    meal_types TEXT[] DEFAULT '{}', -- ['breakfast', 'lunch', 'dinner', 'brunch']
    
    -- Features & Amenities (boolean flags for fast filtering)
    accepts_reservations BOOLEAN DEFAULT false,
    takes_large_groups BOOLEAN DEFAULT false,
    max_party_size INTEGER,
    has_parking BOOLEAN DEFAULT false,
    parking_type VARCHAR(50), -- 'street', 'lot', 'garage', 'valet'
    has_wifi BOOLEAN DEFAULT false,
    has_outdoor_seating BOOLEAN DEFAULT false,
    wheelchair_accessible BOOLEAN DEFAULT false,
    accepts_credit_cards BOOLEAN DEFAULT true,
    
    -- Ambiance & Atmosphere
    noise_level VARCHAR(20), -- 'quiet', 'moderate', 'loud'
    dress_code VARCHAR(50), -- 'casual', 'business_casual', 'formal'
    ambiance_tags TEXT[] DEFAULT '{}', -- ['romantic', 'family-friendly', 'trendy']
    good_for_working BOOLEAN DEFAULT false,
    good_for_groups BOOLEAN DEFAULT false,
    good_for_kids BOOLEAN DEFAULT false,
    
    -- Business Hours (simplified for MVP - store as JSON)
    hours_json JSONB, -- {monday: {open: "09:00", close: "22:00"}, ...}
    is_open_now BOOLEAN,
    
    -- Ratings & Stats
    average_rating DECIMAL(3, 2),
    total_reviews INTEGER DEFAULT 0,
    google_rating DECIMAL(3, 2),
    google_review_count INTEGER DEFAULT 0,
    
    -- Price Range (in cents for precision)
    price_range_low INTEGER,
    price_range_high INTEGER,
    
    -- Popularity Metrics
    popularity_score DECIMAL(5, 2), -- Composite score for ranking
    avg_wait_time_minutes INTEGER,
    
    -- ========================================
    -- FOCUSED EMBEDDINGS (the magic!)
    -- ========================================
    overview_embedding vector(1536),     -- General info, cuisine, vibe
    menu_embedding vector(1536),         -- All menu items
    experience_embedding vector(1536),   -- Reviews, ambiance, service
    dietary_embedding vector(1536),      -- Dietary-specific info
    
    -- Token counts (for monitoring/debugging)
    overview_tokens INTEGER,
    menu_tokens INTEGER,
    experience_tokens INTEGER,
    dietary_tokens INTEGER,
    
    -- Metadata
    data_source VARCHAR(50) DEFAULT 'google_maps', -- 'google_maps', 'manual', 'yelp'
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    last_synced_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    
    -- Search Optimization (pre-computed for speed)
    search_vector tsvector GENERATED ALWAYS AS (
        to_tsvector('english', 
            name || ' ' || 
            COALESCE(array_to_string(cuisine_types, ' '), '') || ' ' ||
            COALESCE(array_to_string(dietary_options, ' '), '')
        )
    ) STORED
);


-- Menu items (normalized)
CREATE TABLE menu_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    
    -- Basic Info
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100), -- 'appetizer', 'entree', 'dessert', 'drink', 'side'
    price_cents INTEGER, -- Store in cents to avoid floating point issues
    
    -- Dietary Attributes (boolean for fast filtering)
    is_vegetarian BOOLEAN DEFAULT false,
    is_vegan BOOLEAN DEFAULT false,
    is_gluten_free BOOLEAN DEFAULT false,
    is_dairy_free BOOLEAN DEFAULT false,
    is_nut_free BOOLEAN DEFAULT false,
    is_keto_friendly BOOLEAN DEFAULT false,
    
    -- Flavor Profile
    spice_level INTEGER CHECK (spice_level BETWEEN 0 AND 5), -- 0 = none, 5 = very spicy
    taste_tags TEXT[] DEFAULT '{}', -- ['sweet', 'savory', 'spicy', 'tangy']
    
    -- Ingredients & Allergens
    ingredients TEXT[] DEFAULT '{}',
    allergens TEXT[] DEFAULT '{}', -- ['nuts', 'shellfish', 'dairy', 'eggs']
    
    -- Portion Info
    portion_size VARCHAR(50), -- 'small', 'regular', 'large', 'shareable'
    calories INTEGER,
    
    -- Popularity
    is_popular BOOLEAN DEFAULT false,
    is_signature_dish BOOLEAN DEFAULT false,
    
    -- Individual item embedding (optional - for very specific dish searches)
    embedding vector(1536),
    
    -- Metadata
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);


-- Reviews (processed and structured)
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    
    -- Source Info
    source VARCHAR(50) NOT NULL, -- 'google', 'manual'
    external_id VARCHAR(255), -- ID from source platform
    author_name VARCHAR(255),
    author_profile_url TEXT,
    
    -- Review Content
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT,
    review_date DATE NOT NULL,
    
    -- LLM-Extracted Insights (processed during ingestion)
    sentiment_score DECIMAL(3, 2), -- -1.0 to 1.0
    mentioned_topics TEXT[] DEFAULT '{}', -- ['service', 'ambiance', 'food_quality']
    
    -- Aspect Ratings (extracted from text)
    food_quality_score INTEGER CHECK (food_quality_score BETWEEN 1 AND 5),
    service_quality_score INTEGER CHECK (service_quality_score BETWEEN 1 AND 5),
    ambiance_score INTEGER CHECK (ambiance_score BETWEEN 1 AND 5),
    value_score INTEGER CHECK (value_score BETWEEN 1 AND 5),
    
    -- Specific Boolean Mentions (for filtering)
    mentions_noise BOOLEAN DEFAULT false,
    mentions_parking BOOLEAN DEFAULT false,
    mentions_wait_time BOOLEAN DEFAULT false,
    mentions_wifi BOOLEAN DEFAULT false,
    mentions_date_night BOOLEAN DEFAULT false,
    mentions_family_friendly BOOLEAN DEFAULT false,
    mentions_work_friendly BOOLEAN DEFAULT false,
    mentions_vegetarian BOOLEAN DEFAULT false,
    mentions_large_groups BOOLEAN DEFAULT false,
    
    -- Review embedding (for semantic search within reviews)
    embedding vector(1536),
    
    -- Metadata
    is_verified BOOLEAN DEFAULT false,
    helpful_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- Restaurant images and descriptions
CREATE TABLE restaurant_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    
    -- Image Info
    image_url TEXT NOT NULL,
    thumbnail_url TEXT,
    image_type VARCHAR(50), -- 'food', 'interior', 'exterior', 'menu_board', 'dish'
    
    -- AI-Generated Descriptions (from vision models)
    caption TEXT, -- "Spacious dining room with wooden tables and warm lighting"
    detected_objects TEXT[] DEFAULT '{}', -- ['tables', 'chairs', 'bar', 'plants']
    
    -- Ambiance Attributes
    ambiance_tags TEXT[] DEFAULT '{}', -- ['modern', 'rustic', 'cozy', 'upscale']
    lighting_type VARCHAR(50), -- 'bright', 'dim', 'natural', 'romantic'
    appears_crowded BOOLEAN,
    
    -- For food images
    detected_dishes TEXT[] DEFAULT '{}',
    plating_style VARCHAR(50), -- 'casual', 'elegant', 'rustic'
    
    -- Image embedding (description embedding)
    embedding vector(1536),
    
    -- Metadata
    source VARCHAR(50), -- 'google_maps', 'manual_upload'
    uploaded_by UUID, -- User ID if manual upload
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

-- Restaurant indexes
CREATE INDEX idx_restaurants_location ON restaurants USING GIST(location);
CREATE INDEX idx_restaurants_cuisine ON restaurants USING GIN(cuisine_types);
CREATE INDEX idx_restaurants_dietary ON restaurants USING GIN(dietary_options);
CREATE INDEX idx_restaurants_price ON restaurants(price_level) WHERE price_level IS NOT NULL;
CREATE INDEX idx_restaurants_rating ON restaurants(average_rating DESC) WHERE average_rating IS NOT NULL;
CREATE INDEX idx_restaurants_active ON restaurants(is_active) WHERE is_active = true;
CREATE INDEX idx_restaurants_search_vector ON restaurants USING GIN(search_vector);

-- Boolean feature indexes (for common filter combinations)
CREATE INDEX idx_restaurants_wifi ON restaurants(has_wifi) WHERE has_wifi = true;
CREATE INDEX idx_restaurants_parking ON restaurants(has_parking) WHERE has_parking = true;
CREATE INDEX idx_restaurants_working ON restaurants(good_for_working) WHERE good_for_working = true;
CREATE INDEX idx_restaurants_noise ON restaurants(noise_level) WHERE noise_level IS NOT NULL;

-- Vector similarity indexes (IVFFlat for speed)
CREATE INDEX idx_restaurants_overview_embedding ON restaurants 
    USING ivfflat (overview_embedding vector_cosine_ops)
    WITH (lists = 100);

CREATE INDEX idx_restaurants_menu_embedding ON restaurants 
    USING ivfflat (menu_embedding vector_cosine_ops)
    WITH (lists = 100);

CREATE INDEX idx_restaurants_experience_embedding ON restaurants 
    USING ivfflat (experience_embedding vector_cosine_ops)
    WITH (lists = 100);

CREATE INDEX idx_restaurants_dietary_embedding ON restaurants 
    USING ivfflat (dietary_embedding vector_cosine_ops)
    WITH (lists = 100);

-- Menu item indexes
CREATE INDEX idx_menu_restaurant ON menu_items(restaurant_id);
CREATE INDEX idx_menu_category ON menu_items(category);
CREATE INDEX idx_menu_dietary ON menu_items(is_vegetarian, is_vegan, is_gluten_free);
CREATE INDEX idx_menu_price ON menu_items(price_cents);
CREATE INDEX idx_menu_popular ON menu_items(is_popular) WHERE is_popular = true;

-- Review indexes
CREATE INDEX idx_reviews_restaurant ON reviews(restaurant_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_date ON reviews(review_date DESC);
CREATE INDEX idx_reviews_source ON reviews(source);
CREATE INDEX idx_reviews_topics ON reviews USING GIN(mentioned_topics);

-- Image indexes
CREATE INDEX idx_images_restaurant ON restaurant_images(restaurant_id);
CREATE INDEX idx_images_type ON restaurant_images(image_type);


-- =============================================
-- ROW LEVEL SECURITY (RLS) - Supabase Best Practice
-- =============================================

-- Enable RLS
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE restaurant_images ENABLE ROW LEVEL SECURITY;

-- Public read access (anyone can search)
CREATE POLICY "Public restaurants are viewable by everyone" 
    ON restaurants FOR SELECT 
    USING (is_active = true);

CREATE POLICY "Public menu items are viewable by everyone" 
    ON menu_items FOR SELECT 
    USING (true);

CREATE POLICY "Public reviews are viewable by everyone" 
    ON reviews FOR SELECT 
    USING (true);

CREATE POLICY "Public images are viewable by everyone" 
    ON restaurant_images FOR SELECT 
    USING (true);

-- Write access only for authenticated users (for manual entry)
CREATE POLICY "Authenticated users can insert restaurants" 
    ON restaurants FOR INSERT 
    WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update their restaurants" 
    ON restaurants FOR UPDATE 
    USING (auth.uid() IS NOT NULL);


-- =============================================
-- FUNCTIONS & TRIGGERS
-- =============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_restaurants_updated_at 
    BEFORE UPDATE ON restaurants
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_menu_items_updated_at 
    BEFORE UPDATE ON menu_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- Auto-generate PostGIS point from lat/lon
CREATE OR REPLACE FUNCTION update_location_point()
RETURNS TRIGGER AS $$
BEGIN
    NEW.location = ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326)::geography;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_restaurant_location 
    BEFORE INSERT OR UPDATE OF latitude, longitude ON restaurants
    FOR EACH ROW EXECUTE FUNCTION update_location_point();


-- Update restaurant stats when reviews change
CREATE OR REPLACE FUNCTION update_restaurant_stats()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE restaurants
    SET 
        total_reviews = (SELECT COUNT(*) FROM reviews WHERE restaurant_id = NEW.restaurant_id),
        average_rating = (SELECT AVG(rating) FROM reviews WHERE restaurant_id = NEW.restaurant_id)
    WHERE id = NEW.restaurant_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_stats_on_review_insert 
    AFTER INSERT ON reviews
    FOR EACH ROW EXECUTE FUNCTION update_restaurant_stats();


-- =============================================
-- HELPER VIEWS (Optional - for easier querying)
-- =============================================

-- Materialized view for search-optimized data
CREATE MATERIALIZED VIEW restaurant_search_summary AS
SELECT 
    r.id,
    r.name,
    r.address,
    r.city,
    r.latitude,
    r.longitude,
    r.cuisine_types,
    r.price_level,
    r.average_rating,
    r.has_wifi,
    r.has_parking,
    r.good_for_working,
    r.noise_level,
    r.overview_embedding,
    r.menu_embedding,
    r.experience_embedding,
    r.dietary_embedding,
    
    -- Aggregated menu stats
    COUNT(DISTINCT mi.id) as total_menu_items,
    COUNT(DISTINCT mi.id) FILTER (WHERE mi.is_vegetarian) as vegetarian_count,
    COUNT(DISTINCT mi.id) FILTER (WHERE mi.is_vegan) as vegan_count,
    COUNT(DISTINCT mi.id) FILTER (WHERE mi.is_gluten_free) as gluten_free_count,
    
    -- Review insights
    AVG(rev.sentiment_score) as avg_sentiment,
    COUNT(rev.id) FILTER (WHERE rev.mentions_work_friendly) as work_mentions,
    COUNT(rev.id) FILTER (WHERE rev.mentions_date_night) as date_mentions
    
FROM restaurants r
LEFT JOIN menu_items mi ON mi.restaurant_id = r.id
LEFT JOIN reviews rev ON rev.restaurant_id = r.id
WHERE r.is_active = true
GROUP BY r.id;

-- Create index on materialized view
CREATE INDEX idx_search_summary_embeddings ON restaurant_search_summary 
    USING ivfflat (overview_embedding vector_cosine_ops);

-- Refresh materialized view (call this periodically or after bulk updates)
-- REFRESH MATERIALIZED VIEW CONCURRENTLY restaurant_search_summary;


-- =============================================
-- SAMPLE SEARCH FUNCTION (for testing)
-- =============================================

CREATE OR REPLACE FUNCTION search_restaurants_nearby(
    user_lat DECIMAL,
    user_lon DECIMAL,
    max_distance_meters INTEGER DEFAULT 5000,
    query_embedding vector DEFAULT NULL,
    embedding_type TEXT DEFAULT 'overview',
    min_rating DECIMAL DEFAULT NULL,
    result_limit INTEGER DEFAULT 20
)
RETURNS TABLE (
    id UUID,
    name VARCHAR,
    distance_meters DECIMAL,
    similarity_score DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        r.id,
        r.name,
        ST_Distance(
            r.location,
            ST_SetSRID(ST_MakePoint(user_lon, user_lat), 4326)::geography
        ) as distance_meters,
        CASE 
            WHEN query_embedding IS NOT NULL THEN
                (1 - (
                    CASE embedding_type
                        WHEN 'overview' THEN r.overview_embedding
                        WHEN 'menu' THEN r.menu_embedding
                        WHEN 'experience' THEN r.experience_embedding
                        WHEN 'dietary' THEN r.dietary_embedding
                    END <=> query_embedding
                ))::DECIMAL
            ELSE NULL
        END as similarity_score
    FROM restaurants r
    WHERE 
        r.is_active = true
        AND ST_DWithin(
            r.location,
            ST_SetSRID(ST_MakePoint(user_lon, user_lat), 4326)::geography,
            max_distance_meters
        )
        AND (min_rating IS NULL OR r.average_rating >= min_rating)
    ORDER BY 
        CASE WHEN query_embedding IS NOT NULL 
            THEN (CASE embedding_type
                WHEN 'overview' THEN r.overview_embedding
                WHEN 'menu' THEN r.menu_embedding
                WHEN 'experience' THEN r.experience_embedding
                WHEN 'dietary' THEN r.dietary_embedding
            END <=> query_embedding)
            ELSE distance_meters 
        END
    LIMIT result_limit;
END;
$$ LANGUAGE plpgsql;