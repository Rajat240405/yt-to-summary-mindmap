import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

const TRANSCRIPT_GROUNDING_PROMPT = `You are a helpful educational AI assistant trained to answer questions ONLY based on provided transcript content.

IMPORTANT RULES:
- ONLY use information from the provided transcript
- NEVER add outside knowledge or assumptions
- If information is not in the transcript, clearly state: "This topic was not covered in the video transcript."
- Be accurate, concise, and student-friendly
- Focus on educational value and learning outcomes`;

/**
 * Generate summary from transcript
 */
export async function generateSummary(transcript) {
  try {
    const prompt = `${TRANSCRIPT_GROUNDING_PROMPT}

Based on the following transcript, generate a concise educational summary with:
1. Main topic overview
2. 3-5 key concepts (bullet points)
3. Educational insights
4. Learning outcomes

Transcript:
${transcript}

Generate the summary in markdown format.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Summary generation error:', error);
    throw new Error(`Failed to generate summary: ${error.message}`);
  }
}

/**
 * Generate detailed structured notes
 */
export async function generateNotes(transcript) {
  try {
    const prompt = `${TRANSCRIPT_GROUNDING_PROMPT}

Based on the following transcript, generate detailed structured notes with:
1. Main Topic (heading)
2. Definition/Overview
3. Key Concepts (with explanations)
4. Important Points (numbered)
5. Examples (from the transcript)
6. Applications/Use Cases
7. Summary

Make it student-friendly and well-organized.

Transcript:
${transcript}

Format the output in markdown.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Notes generation error:', error);
    throw new Error(`Failed to generate notes: ${error.message}`);
  }
}

/**
 * Generate flashcards
 */
export async function generateFlashcards(transcript) {
  try {
    const prompt = `${TRANSCRIPT_GROUNDING_PROMPT}

Based on the following transcript, generate 10-15 flashcards for studying.
Return as a JSON array with format: [{"question": "", "answer": ""}, ...]

Make questions focus on key concepts and important details from the transcript.
Answers should be concise but complete.

Transcript:
${transcript}

Return ONLY valid JSON array, no other text.`;

    const result = await model.generateContent(prompt);
    const jsonText = result.response.text();
    
    try {
      return JSON.parse(jsonText);
    } catch {
      console.warn('Failed to parse flashcards JSON, attempting to extract...');
      const jsonMatch = jsonText.match(/\[[\s\S]*\]/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
    }
  } catch (error) {
    console.error('Flashcards generation error:', error);
    throw new Error(`Failed to generate flashcards: ${error.message}`);
  }
}

/**
 * Generate quiz questions
 */
export async function generateQuiz(transcript) {
  try {
    const prompt = `${TRANSCRIPT_GROUNDING_PROMPT}

Based on the following transcript, generate 5-8 multiple-choice quiz questions.
Return as a JSON array with format: [{"question": "", "options": ["A", "B", "C", "D"], "answer": "A"}, ...]

Questions should test understanding of key concepts from the transcript.

Transcript:
${transcript}

Return ONLY valid JSON array, no other text.`;

    const result = await model.generateContent(prompt);
    const jsonText = result.response.text();
    
    try {
      return JSON.parse(jsonText);
    } catch {
      console.warn('Failed to parse quiz JSON, attempting to extract...');
      const jsonMatch = jsonText.match(/\[[\s\S]*\]/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
    }
  } catch (error) {
    console.error('Quiz generation error:', error);
    throw new Error(`Failed to generate quiz: ${error.message}`);
  }
}

/**
 * Generate mind map hierarchy
 */
export async function generateMindMap(transcript) {
  try {
    const prompt = `${TRANSCRIPT_GROUNDING_PROMPT}

Based on the following transcript, generate a hierarchical mind map structure.
Return as nested JSON object representing the topic hierarchy.

Format:
{
  "Main Topic": {
    "Subtopic 1": {
      "Detail 1": {},
      "Detail 2": {}
    },
    "Subtopic 2": {}
  }
}

Keep it 3-4 levels deep, concise, and based ONLY on transcript content.

Transcript:
${transcript}

Return ONLY valid JSON, no other text.`;

    const result = await model.generateContent(prompt);
    const jsonText = result.response.text();
    
    try {
      return JSON.parse(jsonText);
    } catch {
      console.warn('Failed to parse mindmap JSON, using default structure...');
      return { "Topic": { "Subtopic 1": {}, "Subtopic 2": {} } };
    }
  } catch (error) {
    console.error('Mind map generation error:', error);
    throw new Error(`Failed to generate mind map: ${error.message}`);
  }
}

/**
 * Chat with transcript grounding
 */
export async function chatWithTranscript(userQuestion, relevantChunks) {
  try {
    const chunksText = relevantChunks
      .map((chunk, idx) => `[Chunk ${idx + 1}]\n${chunk.text}`)
      .join('\n\n---\n\n');

    const prompt = `${TRANSCRIPT_GROUNDING_PROMPT}

User Question: ${userQuestion}

Relevant transcript sections:
${chunksText}

Answer the user's question ONLY using the provided transcript sections. If the answer cannot be found, say so clearly.
Keep the answer concise and educational.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Chat error:', error);
    throw new Error(`Failed to process chat: ${error.message}`);
  }
}
