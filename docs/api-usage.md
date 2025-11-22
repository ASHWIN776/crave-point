# Search API Usage Guide

The Crave Point search API implements a sophisticated 3-step search flow:

1. **LLM Filter Extraction** - Uses Gemini to extract structured filters from natural language
2. **SQL Filtering** - Applies filters to narrow down candidate restaurants
3. **Semantic Search** - Uses pgvector to find the most relevant results

## Endpoint

```
POST /api/search
GET /api/search
```

## Request Format

### POST Request

```json
{
  "query": "quiet Italian restaurant with vegetarian options",
  "location": {
    "latitude": 37.7749,
    "longitude": -122.4194
  },
  "maxDistanceMeters": 5000,
  "limit": 20
}
```

### GET Request

```
GET /api/search?query=quiet%20Italian%20restaurant&lat=37.7749&lon=-122.4194&limit=20
```

## Request Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `query` | string | Yes | Natural language search query |
| `location` | object | No | User's location for proximity search |
| `location.latitude` | number | No | Latitude coordinate |
| `location.longitude` | number | No | Longitude coordinate |
| `maxDistanceMeters` | number | No | Maximum distance in meters (default: 5000) |
| `limit` | number | No | Maximum number of results (default: 20) |

## Response Format

```json
{
  "results": [
    {
      "id": "uuid",
      "name": "Restaurant Name",
      "address": "123 Main St",
      "city": "San Francisco",
      "latitude": 37.7749,
      "longitude": -122.4194,
      "cuisine_types": ["italian"],
      "price_level": 2,
      "average_rating": 4.5,
      "has_wifi": true,
      "has_parking": true,
      "noise_level": "quiet",
      "similarity_score": 0.85,
      "rank_score": 0.78,
      "distance_meters": 1234.56
    }
  ],
  "filters": {
    "cuisineTypes": ["italian"],
    "noiseLevel": "quiet",
    "dietaryOptions": ["vegetarian"],
    "embeddingType": "overview",
    "semanticQuery": "quiet italian restaurant vegetarian options"
  },
  "totalResults": 15,
  "processingTimeMs": 1234
}
```

## Example Queries

### Basic Search
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "best pizza near me"}'
```

### Location-Based Search
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "romantic dinner spot",
    "location": {
      "latitude": 37.7749,
      "longitude": -122.4194
    },
    "maxDistanceMeters": 3000
  }'
```

### Complex Query
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "quiet coffee shop where I can work on my laptop with good wifi and vegetarian food options",
    "location": {
      "latitude": 37.7749,
      "longitude": -122.4194
    },
    "limit": 10
  }'
```

## How It Works

### Step 1: Filter Extraction

The LLM (Gemini) analyzes your natural language query and extracts:
- Cuisine types
- Dietary requirements
- Price preferences
- Ambiance preferences
- Required features (WiFi, parking, etc.)
- Semantic intent for vector search

Example:
```
Input: "quiet Italian restaurant with vegetarian options"
Output: {
  cuisineTypes: ["italian"],
  noiseLevel: "quiet",
  dietaryOptions: ["vegetarian"],
  embeddingType: "overview"
}
```

### Step 2: SQL Filtering

Applies extracted filters to the database:
```sql
SELECT * FROM restaurants
WHERE cuisine_types && ARRAY['italian']
  AND noise_level = 'quiet'
  AND dietary_options && ARRAY['vegetarian']
  AND is_active = true
```

### Step 3: Semantic Search

Generates an embedding for the query and performs vector similarity search:
```sql
SELECT * FROM match_restaurants(
  query_embedding,
  'overview',
  0.5,
  20,
  filtered_restaurant_ids
)
ORDER BY similarity_score DESC
```

## Ranking Algorithm

Final results are ranked using a weighted combination:
- **60%** Semantic similarity score
- **25%** Average rating (normalized)
- **15%** Popularity (review count)

## Error Handling

### 400 Bad Request
```json
{
  "error": "Query is required and must be a string"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error",
  "message": "Failed to generate embedding"
}
```

## Performance Considerations

- **Average response time**: 1-3 seconds
  - LLM filter extraction: ~500ms
  - SQL filtering: ~100ms
  - Embedding generation: ~200ms
  - Vector search: ~200ms
  
- **Optimization tips**:
  - Use location filters to reduce search space
  - Set appropriate limits (default: 20)
  - Cache common queries (future enhancement)

## Testing

You can test the API using the included examples or create your own:

```javascript
// Example using fetch
const response = await fetch('/api/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: 'spicy Thai food with outdoor seating',
    location: {
      latitude: 37.7749,
      longitude: -122.4194
    }
  })
});

const data = await response.json();
console.log(data.results);
```
