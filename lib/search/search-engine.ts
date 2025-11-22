import { extractSearchFilters } from '../ai/filter-extraction';
import { generateQueryEmbedding } from '../ai/embeddings';
import { searchRestaurantsByFilters, searchRestaurantsBySemantic } from '../supabase/database';
import { SearchRequest, SearchResponse, RestaurantSearchResult } from '../supabase/types';

/**
 * Main search orchestration function
 * Implements the 3-step search flow:
 * 1. Extract filters from natural language query using LLM
 * 2. Apply SQL filters to narrow down restaurants
 * 3. Perform semantic search using pgvector on filtered results
 */
export async function searchRestaurants(
  request: SearchRequest
): Promise<SearchResponse> {
  const startTime = Date.now();

  try {
    // Step 1: Extract structured filters from natural language query using Gemini
    console.log('Step 1: Extracting filters from query:', request.query);
    const filters = await extractSearchFilters(request.query);

    // Add location from request if provided
    if (request.location) {
      filters.location = {
        latitude: request.location.latitude,
        longitude: request.location.longitude,
        maxDistanceMeters: request.maxDistanceMeters || 5000,
      };
    }

    console.log('Extracted filters:', filters);

    // Step 2: Apply SQL filters to get candidate restaurants
    console.log('Step 2: Applying SQL filters');
    const sqlLimit = request.limit ? request.limit * 5 : 100; // Get more candidates for semantic search
    const candidateRestaurants = await searchRestaurantsByFilters(filters, sqlLimit);

    console.log(`Found ${candidateRestaurants.length} candidate restaurants`);

    // If no candidates found, return empty results
    if (candidateRestaurants.length === 0) {
      return {
        results: [],
        filters,
        totalResults: 0,
        processingTimeMs: Date.now() - startTime,
      };
    }

    // Step 3: Generate embedding and perform semantic search
    console.log('Step 3: Performing semantic search');
    const semanticQuery = filters.semanticQuery || request.query;
    const queryEmbedding = await generateQueryEmbedding(semanticQuery);

    const embeddingType = filters.embeddingType || 'overview';
    const candidateIds = candidateRestaurants.map(r => r.id);

    const semanticResults = await searchRestaurantsBySemantic(
      queryEmbedding,
      embeddingType,
      candidateIds,
      request.limit || 20
    );

    console.log(`Semantic search returned ${semanticResults.length} results`);

    // Calculate final ranking score (combination of similarity and other factors)
    const rankedResults = semanticResults.map(restaurant => ({
      ...restaurant,
      rank_score: calculateRankScore(restaurant),
    }));

    // Sort by rank score
    rankedResults.sort((a, b) => (b.rank_score || 0) - (a.rank_score || 0));

    const processingTimeMs = Date.now() - startTime;
    console.log(`Search completed in ${processingTimeMs}ms`);

    return {
      results: rankedResults,
      filters,
      totalResults: rankedResults.length,
      processingTimeMs,
    };
  } catch (error) {
    console.error('Error in search flow:', error);
    throw error;
  }
}

/**
 * Calculate a combined ranking score for a restaurant
 * Combines semantic similarity with other quality signals
 */
function calculateRankScore(restaurant: RestaurantSearchResult): number {
  const similarityScore = restaurant.similarity_score || 0;
  const ratingScore = (restaurant.average_rating || 0) / 5; // Normalize to 0-1
  const popularityScore = Math.min((restaurant.total_reviews || 0) / 100, 1); // Normalize, cap at 100 reviews

  // Weighted combination
  // 60% semantic similarity, 25% rating, 15% popularity
  return (
    similarityScore * 0.6 +
    ratingScore * 0.25 +
    popularityScore * 0.15
  );
}
