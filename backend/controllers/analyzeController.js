import { extractTranscript } from '../services/transcriptService.js';
import { chunkTranscriptWithTimestamps } from '../utils/chunkText.js';
import { embedChunks } from '../embeddings/embedChunks.js';
import {
  generateSummary,
  generateNotes,
  generateFlashcards,
  generateQuiz,
  generateMindMap,
  chatWithTranscript,
} from '../ai/geminiService.js';
import { searchRelevantChunks, buildRAGContext } from '../rag/searchRelevantChunks.js';

/**
 * Main analysis controller
 * Extract, process, and generate all learning materials
 */
export async function analyzeVideo(videoUrl) {
  try {
    // Step 1: Extract transcript
    console.log('📹 Extracting transcript...');
    const transcriptData = await extractTranscript(videoUrl);
    const { fullText, transcript, videoId } = transcriptData;

    // Step 2: Chunk transcript
    console.log('📄 Chunking transcript...');
    const chunks = chunkTranscriptWithTimestamps(transcript, 500);

    // Step 3: Generate embeddings
    console.log('🔢 Generating embeddings...');
    const embeddedChunks = await embedChunks(chunks);

    // Step 4: Generate all learning materials
    console.log('✏️ Generating learning materials...');
    const [summary, notes, flashcards, quiz, mindmap] = await Promise.all([
      generateSummary(fullText),
      generateNotes(fullText),
      generateFlashcards(fullText),
      generateQuiz(fullText),
      generateMindMap(fullText),
    ]);

    console.log('✅ Analysis complete!');

    return {
      success: true,
      data: {
        videoId,
        transcript,
        chunks,
        embeddedChunks,
        summary,
        notes,
        flashcards,
        quiz,
        mindmap,
      },
    };
  } catch (error) {
    console.error('Analysis error:', error);
    throw new Error(`Video analysis failed: ${error.message}`);
  }
}

/**
 * Chat with transcript context
 */
export async function processChat(question, embeddedChunks) {
  try {
    // Find relevant chunks
    const relevantChunks = await searchRelevantChunks(question, embeddedChunks, 5);
    
    // Build RAG context
    const ragContext = buildRAGContext(relevantChunks);

    // Generate answer
    const answer = await chatWithTranscript(question, relevantChunks);

    return {
      success: true,
      data: {
        answer,
        context: ragContext,
      },
    };
  } catch (error) {
    console.error('Chat error:', error);
    throw new Error(`Chat processing failed: ${error.message}`);
  }
}
