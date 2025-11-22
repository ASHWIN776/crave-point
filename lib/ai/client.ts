import { google } from '@ai-sdk/google';
import { openai } from '@ai-sdk/openai';

// Gemini client for filter extraction
export const geminiModel = google('gemini-2.0-flash-exp');

// OpenAI client for embeddings
export const embeddingModel = openai.embedding('text-embedding-3-small');

// Model configurations
export const AI_CONFIG = {
  filterExtraction: {
    model: geminiModel,
    temperature: 0.1, // Low temperature for consistent structured output
    maxTokens: 1000,
  },
  embedding: {
    model: embeddingModel,
    dimensions: 1536, // text-embedding-3-small default
  },
} as const;
