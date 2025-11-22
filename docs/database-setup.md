# Database Setup Guide

This guide will help you set up the Supabase database for Crave Point.

## Prerequisites

- Supabase project created
- Supabase CLI installed (optional, for migrations)

## Option 1: Using Supabase Dashboard (Recommended for Quick Setup)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Create a new query
4. Copy the entire contents of `supabase/migrations/20250122_initial_schema.sql`
5. Paste into the SQL editor
6. Click **Run** to execute the migration

## Option 2: Using Supabase CLI (Recommended for Version Control)

### Install Supabase CLI

```bash
npm install -g supabase
```

### Initialize Supabase (if not already done)

```bash
supabase init
```

### Link to your project

```bash
supabase link --project-ref your-project-ref
```

### Run the migration

```bash
supabase db push
```

## Verify Installation

After running the migration, verify that the following were created:

### Extensions
- ✅ `vector` - for pgvector embeddings
- ✅ `postgis` - for geospatial queries
- ✅ `uuid-ossp` - for UUID generation

### Tables
- ✅ `restaurants` - Core restaurant data
- ✅ `menu_items` - Menu items
- ✅ `reviews` - Reviews with LLM-extracted insights
- ✅ `restaurant_images` - Images with AI descriptions

### Functions
- ✅ `search_restaurants_nearby` - Location-based search
- ✅ `match_restaurants` - Semantic similarity search
- ✅ `update_updated_at_column` - Auto-update timestamps
- ✅ `update_location_point` - Auto-generate PostGIS points
- ✅ `update_restaurant_stats` - Auto-update restaurant stats

### Indexes
Check that vector indexes were created:
- `idx_restaurants_overview_embedding`
- `idx_restaurants_menu_embedding`
- `idx_restaurants_experience_embedding`
- `idx_restaurants_dietary_embedding`

## Testing the Database

You can test the database with some sample data:

```sql
-- Insert a test restaurant
INSERT INTO restaurants (
  name, 
  address, 
  latitude, 
  longitude,
  cuisine_types,
  price_level,
  dietary_options,
  has_wifi,
  good_for_working,
  noise_level
) VALUES (
  'Test Cafe',
  '123 Main St, San Francisco, CA',
  37.7749,
  -122.4194,
  ARRAY['cafe', 'american'],
  2,
  ARRAY['vegetarian', 'vegan'],
  true,
  true,
  'quiet'
);
```

## Next Steps

1. Set up your environment variables (see `docs/env-setup.md`)
2. Add restaurant data (either manually or via API)
3. Generate embeddings for restaurants
4. Test the search API at `/api/search`

## Troubleshooting

### pgvector extension not found
Make sure you're using a Supabase project that supports pgvector. All new projects should have this enabled by default.

### PostGIS extension not found
PostGIS should be available on all Supabase projects. If not, contact Supabase support.

### Migration fails
- Check that you have the correct permissions
- Ensure you're connected to the right project
- Try running the SQL manually in the Supabase dashboard
