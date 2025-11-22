import { embed } from 'ai';
import { AI_CONFIG } from './client';

/**
 * Generate an embedding for a given text using OpenAI's text-embedding-3-small
 * @param text The text to generate an embedding for
 * @returns A 1536-dimensional embedding vector
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const { embedding } = await embed({
      model: AI_CONFIG.embedding.model,
      value: text,
    });

    return embedding;
  } catch (error) {
    console.error('Error generating embedding:', error);
    throw new Error('Failed to generate embedding');
  }
}

/**
 * Generate an embedding optimized for search queries
 * This can include preprocessing like removing stop words, etc.
 * @param query The search query
 * @returns A 1536-dimensional embedding vector
 */
export async function generateQueryEmbedding(query: string): Promise<number[]> {
  // For now, just use the standard embedding
  // In the future, we could add query-specific preprocessing
  return generateEmbedding(query);
}

/**
 * Generate embeddings for multiple texts in batch
 * @param texts Array of texts to generate embeddings for
 * @returns Array of embedding vectors
 */
export async function generateEmbeddingsBatch(
  texts: string[]
): Promise<number[][]> {
  try {
    const embeddings = await Promise.all(texts.map((text) => generateEmbedding(text)));
    return embeddings;
  } catch (error) {
    console.error('Error generating batch embeddings:', error);
    throw new Error('Failed to generate batch embeddings');
  }
}
