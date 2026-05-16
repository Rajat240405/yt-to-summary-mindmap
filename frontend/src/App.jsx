import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ResultsPage from './pages/ResultsPage';

export default function App() {
  const [analysisData, setAnalysisData] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-dark via-darker to-dark">
        <Navbar />
        <Routes>
          <Route 
            path="/" 
            element={<HomePage setAnalysisData={setAnalysisData} />} 
          />
          <Route 
            path="/results" 
            element={<ResultsPage data={analysisData} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}
