import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="glass-effect border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold gradient-text">
          🎬 YouTube AI Learn
        </Link>
        <div className="flex gap-4">
          <Link 
            to="/" 
            className="px-4 py-2 hover:text-indigo-400 transition-colors"
          >
            Home
          </Link>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-4 py-2 hover:text-indigo-400 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
