export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const analyzeVideo = async (videoUrl) => {
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ videoUrl }),
  });

  if (!response.ok) {
    throw new Error('Failed to analyze video');
  }

  return response.json();
};

export const chatWithTranscript = async (question, embeddedChunks) => {
  const response = await fetch(`${API_BASE_URL}/analyze/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, embeddedChunks }),
  });

  if (!response.ok) {
    throw new Error('Failed to process chat');
  }

  return response.json();
};
