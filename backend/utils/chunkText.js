/**
 * Split text into semantic chunks with overlap
 * @param {string} text - Text to chunk
 * @param {number} chunkSize - Words per chunk (default 500)
 * @param {number} overlapSize - Overlapping words (default 50)
 * @returns {Array<Object>} Array of chunks with text and metadata
 */
export function chunkText(text, chunkSize = 500, overlapSize = 50) {
  if (!text || text.trim().length === 0) {
    return [];
  }

  const words = text.split(/\s+/);
  const chunks = [];
  let startIdx = 0;

  while (startIdx < words.length) {
    const endIdx = Math.min(startIdx + chunkSize, words.length);
    const chunkWords = words.slice(startIdx, endIdx);
    const chunkText = chunkWords.join(' ');

    chunks.push({
      text: chunkText,
      startWord: startIdx,
      endWord: endIdx,
      index: chunks.length,
    });

    startIdx = endIdx - overlapSize;

    // Prevent infinite loop
    if (startIdx <= chunks[chunks.length - 1].startWord) {
      startIdx = endIdx;
    }
  }

  return chunks;
}

/**
 * Split transcript segments into chunks while preserving timestamps
 * @param {Array} timestampedSegments - Array with {text, timestamp, duration}
 * @param {number} chunkSize - Words per chunk
 * @returns {Array<Object>} Chunked segments with timestamps
 */
export function chunkTranscriptWithTimestamps(timestampedSegments, chunkSize = 500) {
  if (!timestampedSegments || timestampedSegments.length === 0) {
    return [];
  }

  const chunks = [];
  let currentChunk = '';
  let currentStartTime = timestampedSegments[0]?.timestamp;
  let wordCount = 0;
  let endTime = currentStartTime;

  timestampedSegments.forEach((segment, idx) => {
    const segmentWords = segment.text.split(/\s+/).length;
    
    if (wordCount + segmentWords > chunkSize && currentChunk.trim()) {
      chunks.push({
        text: currentChunk.trim(),
        startTime: currentStartTime,
        endTime: endTime,
        index: chunks.length,
      });

      currentChunk = '';
      wordCount = 0;
      currentStartTime = segment.timestamp;
    }

    currentChunk += (currentChunk ? ' ' : '') + segment.text;
    wordCount += segmentWords;
    endTime = segment.timestamp;
  });

  // Add remaining chunk
  if (currentChunk.trim()) {
    chunks.push({
      text: currentChunk.trim(),
      startTime: currentStartTime,
      endTime: endTime,
      index: chunks.length,
    });
  }

  return chunks;
}
