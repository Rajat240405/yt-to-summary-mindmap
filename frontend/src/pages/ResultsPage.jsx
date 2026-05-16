import React from 'react';
import { useNavigate } from 'react-router-dom';
import ResultsTabs from '../components/ResultsTabs';
import FloatingChat from '../components/FloatingChat';
import { getVideoThumbnail } from '../utils/youtubeUtils';

export default function ResultsPage({ data }) {
  const navigate = useNavigate();

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">No analysis data available</p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="btn-secondary mb-8"
        >
          ← Analyze Another Video
        </button>

        {/* Video Header */}
        <div className="card mb-8 flex gap-6">
          <img
            src={getVideoThumbnail(data.videoId)}
            alt="Video thumbnail"
            className="w-48 h-32 rounded-lg object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold mb-2 gradient-text">
              Video Analysis Complete ✨
            </h1>
            <p className="text-gray-400 mb-2">
              Video ID: <code className="text-gray-300">{data.videoId}</code>
            </p>
            <p className="text-gray-400">
              {data.transcript?.length || 0} transcript segments • {data.chunks?.length || 0} chunks • Ready for chat
            </p>
          </div>
        </div>

        {/* Results Tabs */}
        <ResultsTabs data={data} />

        {/* Chat Button */}
        <FloatingChat embeddedChunks={data.embeddedChunks} />
      </div>
    </div>
  );
}
