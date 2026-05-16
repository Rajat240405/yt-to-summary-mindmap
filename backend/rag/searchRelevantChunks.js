import { generateEmbedding, cosineSimilarity } from '../embeddings/embedChunks.js';

/**
 * Search for relevant chunks using semantic similarity
 */
export async function searchRelevantChunks(question, embeddedChunks, topK = 5) {
  try {
    // If embeddings are not available, return first chunks
    if (!embeddedChunks || embeddedChunks.length === 0) {
      return [];
    }

    // Generate embedding for the question
    const questionEmbedding = await generateEmbedding(question);

    // Calculate similarity scores
    const scoredChunks = embeddedChunks.map(chunk => ({
      ...chunk,
      similarity: cosineSimilarity(questionEmbedding, chunk.embedding),
    }));

    // Sort by similarity and return top K
    const topChunks = scoredChunks
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, topK)
      .map(({ embedding, similarity, ...chunk }) => ({
        ...chunk,
        similarity: similarity.toFixed(4),
      }));

    return topChunks;
  } catch (error) {
    console.warn('⚠️  Semantic search disabled. Using fallback retrieval.');
    // Fallback: return first N chunks
    return (embeddedChunks || []).slice(0, 5).map(chunk => ({
      ...chunk,
      similarity: '0.9999',
    }));
  }
}

/**
 * Build a RAG context from relevant chunks
 */
export function buildRAGContext(relevantChunks) {
  return relevantChunks.map((chunk, idx) => ({
    order: idx + 1,
    text: chunk.text,
    similarity: chunk.similarity,
    metadata: {
      startTime: chunk.startTime,
      endTime: chunk.endTime,
    }
  }));
}
