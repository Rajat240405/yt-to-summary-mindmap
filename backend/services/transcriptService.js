import { YoutubeTranscript } from 'youtube-transcript';
import { extractVideoId } from '../utils/extractVideoId.js';

/**
 * Extract transcript from YouTube video
 * @param {string} url - YouTube URL
 * @returns {Promise<Object>} Transcript data with text, chunks, and timestamps
 */
export async function extractTranscript(url) {
  try {
    const videoId = extractVideoId(url);
    if (!videoId) {
      throw new Error('Invalid YouTube URL format');
    }

    // Fetch transcript
    const transcript = await YoutubeTranscript.fetchTranscript(videoId);

    if (!transcript || transcript.length === 0) {
      throw new Error('No transcript found for this video. Video might have disabled captions.');
    }

    // Merge transcript with proper formatting
    const fullText = transcript.map(item => item.text).join(' ');
    
    // Preserve timestamps
    const timestampedSegments = transcript.map(item => ({
      text: item.text,
      timestamp: formatTime(item.offset),
      duration: item.duration,
    }));

    return {
      success: true,
      fullText,
      transcript: timestampedSegments,
      videoId,
      totalDuration: transcript[transcript.length - 1]?.offset + transcript[transcript.length - 1]?.duration || 0,
    };
  } catch (error) {
    console.error('Transcript extraction error:', error);
    throw new Error(`Failed to extract transcript: ${error.message}`);
  }
}

/**
 * Format milliseconds to readable time
 * @param {number} ms - Milliseconds
 * @returns {string} Formatted time (MM:SS)
 */
function formatTime(ms) {
  const seconds = Math.floor((ms || 0) / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}
