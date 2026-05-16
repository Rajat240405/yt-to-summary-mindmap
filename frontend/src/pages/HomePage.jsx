import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import URLInput from '../components/URLInput';
import { analyzeVideo } from '../services/api';

export default function HomePage({ setAnalysisData }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleAnalyze = async (videoUrl) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await analyzeVideo(videoUrl);
      if (result.success) {
        setAnalysisData(result.data);
        navigate('/results');
      } else {
        setError(result.message || 'Analysis failed');
      }
    } catch (err) {
      setError(err.message || 'Failed to analyze video. Please check the URL and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center mb-12 animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
          🎬 YouTube AI Learning
        </h1>
        <p className="text-xl text-gray-300 mb-4">
          Transform any YouTube video into structured learning materials
        </p>
        <p className="text-gray-400">
          Get summaries, notes, flashcards, quizzes, and mind maps — powered by AI
        </p>
      </div>

      <URLInput onAnalyze={handleAnalyze} isLoading={isLoading} />

      {error && (
        <div className="mt-6 max-w-2xl w-full glass-effect border-red-500/50 border p-4 rounded-lg text-red-400 text-center">
          ❌ {error}
        </div>
      )}

      <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl">
        <FeatureCard 
          icon="📋"
          title="Summary"
          description="AI-generated concise summaries of video content"
        />
        <FeatureCard 
          icon="🎴"
          title="Flashcards"
          description="Interactive flashcards for memorization"
        />
        <FeatureCard 
          icon="🎯"
          title="Quizzes"
          description="Multiple choice quizzes to test understanding"
        />
        <FeatureCard 
          icon="📝"
          title="Notes"
          description="Detailed, structured study notes"
        />
        <FeatureCard 
          icon="🗺️"
          title="Mind Maps"
          description="Visual hierarchy of concepts"
        />
        <FeatureCard 
          icon="💬"
          title="AI Chat"
          description="Ask questions grounded in transcript"
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="card text-center hover:scale-105 transform">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}
