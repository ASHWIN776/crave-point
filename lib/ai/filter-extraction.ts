import { generateObject } from 'ai';
import { z } from 'zod';
import { AI_CONFIG } from './client';
import { SearchFilters } from '../supabase/types';

// Zod schema for structured filter extraction
const searchFiltersSchema = z.object({
  cuisineTypes: z.array(z.string()).optional().describe('Types of cuisine mentioned (e.g., italian, chinese, mexican)'),
  dietaryOptions: z.array(z.string()).optional().describe('Dietary requirements (e.g., vegetarian, vegan, gluten-free, halal, kosher)'),
  mealTypes: z.array(z.string()).optional().describe('Meal types (e.g., breakfast, lunch, dinner, brunch)'),

  priceLevel: z.object({
    min: z.number().min(1).max(4).optional().describe('Minimum price level (1-4, where 1=$ and 4=$$$$)'),
    max: z.number().min(1).max(4).optional().describe('Maximum price level (1-4, where 1=$ and 4=$$$$)'),
  }).optional(),

  minRating: z.number().min(1).max(5).optional().describe('Minimum rating (1-5 stars)'),

  hasWifi: z.boolean().optional().describe('Must have WiFi'),
  hasParking: z.boolean().optional().describe('Must have parking'),
  hasOutdoorSeating: z.boolean().optional().describe('Must have outdoor seating'),
  wheelchairAccessible: z.boolean().optional().describe('Must be wheelchair accessible'),
  acceptsReservations: z.boolean().optional().describe('Must accept reservations'),
  takesLargeGroups: z.boolean().optional().describe('Must accommodate large groups'),

  noiseLevel: z.enum(['quiet', 'moderate', 'loud']).optional().describe('Desired noise level'),
  ambianceTags: z.array(z.string()).optional().describe('Ambiance preferences (e.g., romantic, casual, upscale, cozy, trendy)'),
  goodForWorking: z.boolean().optional().describe('Good for working/studying'),
  goodForGroups: z.boolean().optional().describe('Good for groups'),
  goodForKids: z.boolean().optional().describe('Good for kids/family-friendly'),

  isOpenNow: z.boolean().optional().describe('Must be open now'),

  semanticQuery: z.string().optional().describe('The core semantic intent of the search for embedding-based similarity'),
  embeddingType: z.enum(['overview', 'menu', 'experience', 'dietary']).optional().describe('Which embedding to prioritize: overview (general), menu (food-focused), experience (ambiance/service), dietary (dietary needs)'),
});

/**
 * Extract structured search filters from a natural language query using Gemini
 * @param query The user's natural language search query
 * @returns Structured search filters
 */
export async function extractSearchFilters(query: string): Promise<SearchFilters> {
  try {
    const { object } = await generateObject({
      model: AI_CONFIG.filterExtraction.model,
      schema: searchFiltersSchema,
      prompt: `You are a restaurant search filter extraction system. Analyze the following user query and extract structured search filters.

User Query: "${query}"

Instructions:
1. Extract all explicit filters mentioned (cuisine, dietary needs, price, features, ambiance)
2. Infer implicit filters when obvious (e.g., "date night" → romantic ambiance, moderate noise)
3. For semanticQuery, extract the core intent that should be used for semantic similarity search
4. Choose the most appropriate embeddingType based on the query focus:
   - "overview": General restaurant search, mixed criteria
   - "menu": Food-focused queries (specific dishes, flavors, ingredients)
   - "experience": Ambiance, service, atmosphere focused
   - "dietary": Heavy focus on dietary restrictions/options
5. Be conservative - only set filters you're confident about
6. For boolean filters, only set them if explicitly mentioned or strongly implied

Examples:
- "quiet Italian restaurant with vegetarian options" → cuisineTypes: ["italian"], noiseLevel: "quiet", dietaryOptions: ["vegetarian"], embeddingType: "overview"
- "spicy Sichuan food with good portions" → cuisineTypes: ["sichuan", "chinese"], semanticQuery: "spicy authentic sichuan generous portions", embeddingType: "menu"
- "romantic date night spot, not too expensive" → ambianceTags: ["romantic"], priceLevel: {max: 3}, noiseLevel: "quiet", embeddingType: "experience"
- "coffee shop where I can work on my laptop" → goodForWorking: true, hasWifi: true, semanticQuery: "laptop friendly workspace", embeddingType: "experience"

Now extract filters from the user query.`,
    });

    return object as SearchFilters;
  } catch (error) {
    console.error('Error extracting search filters:', error);

    // Fallback: return basic filters with the query as semantic search
    return {
      semanticQuery: query,
      embeddingType: 'overview',
    };
  }
}
