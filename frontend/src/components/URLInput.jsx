import React, { useRef } from 'react';

export default function URLInput({ onAnalyze, isLoading }) {
  const urlRef = useRef('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = urlRef.current.value.trim();
    if (url) {
      onAnalyze(url);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex flex-col gap-4">
        <div className="relative">
          <input
            ref={urlRef}
            type="url"
            placeholder="Paste YouTube URL (youtube.com/watch?v=... or youtu.be/...)"
            className="w-full px-6 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-indigo-500 text-white placeholder-gray-400"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <span className="loader">⏳</span> Analyzing...
            </>
          ) : (
            <>
              ✨ Analyze Video
            </>
          )}
        </button>
      </div>
    </form>
  );
}
