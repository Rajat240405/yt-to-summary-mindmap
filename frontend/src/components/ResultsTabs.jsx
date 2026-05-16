import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function ResultsTabs({ data }) {
  const [activeTab, setActiveTab] = useState('summary');

  const tabs = [
    { id: 'summary', label: '📋 Summary', content: data.summary },
    { id: 'notes', label: '📝 Notes', content: data.notes },
    { id: 'flashcards', label: '🎴 Flashcards', content: data.flashcards },
    { id: 'quiz', label: '🎯 Quiz', content: data.quiz },
    { id: 'mindmap', label: '🗺️ Mindmap', content: data.mindmap },
  ];

  const renderContent = () => {
    const content = tabs.find(t => t.id === activeTab)?.content;

    if (activeTab === 'summary' || activeTab === 'notes') {
      return (
        <div className="prose prose-invert max-w-none">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      );
    }

    if (activeTab === 'flashcards' && Array.isArray(content)) {
      return <FlashcardsView cards={content} />;
    }

    if (activeTab === 'quiz' && Array.isArray(content)) {
      return <QuizView questions={content} />;
    }

    if (activeTab === 'mindmap' && typeof content === 'object') {
      return <MindmapView data={content} />;
    }

    return <div>Loading...</div>;
  };

  return (
    <div className="w-full">
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="card min-h-96">
        {renderContent()}
      </div>
    </div>
  );
}

// Flashcards Component
function FlashcardsView({ cards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!cards.length) return <div>No flashcards generated</div>;

  const current = cards[currentIndex];

  return (
    <div className="flex flexlex-col items-center justify-center h-96 gap-6">
      <div className="text-gray-400">
        Card {currentIndex + 1} of {cards.length}
      </div>

      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full max-w-md h-64 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 cursor-pointer flex items-center justify-center text-center transition-transform hover:scale-105"
      >
        <div>
          <div className="text-sm text-gray-200 mb-4">
            {isFlipped ? 'Answer' : 'Question'}
          </div>
          <div className="text-xl font-semibold">
            {isFlipped ? current.answer : current.question}
          </div>
          <div className="text-xs text-gray-300 mt-4">Click to flip</div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
          className="btn-secondary disabled:opacity-50"
        >
          ← Previous
        </button>
        <button
          onClick={() => setCurrentIndex(Math.min(cards.length - 1, currentIndex + 1))}
          disabled={currentIndex === cards.length - 1}
          className="btn-secondary disabled:opacity-50"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

// Quiz Component
function QuizView({ questions }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  if (!questions.length) return <div>No quiz generated</div>;

  const current = questions[currentIndex];
  const selectedAnswer = answers[currentIndex];

  const handleSubmit = () => {
    if (selectedAnswer !== undefined) {
      if (currentIndex === questions.length - 1) {
        setShowResults(true);
      } else {
        setCurrentIndex(currentIndex + 1);
      }
    }
  };

  if (showResults) {
    const score = Object.entries(answers).filter(
      ([idx, answer]) => questions[idx].answer === answer
    ).length;

    return (
      <div className="text-center space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Quiz Complete! 🎉</h3>
        <div className="text-4xl font-bold">{score} / {questions.length}</div>
        <p className="text-gray-300">
          {((score / questions.length) * 100).toFixed(0)}% Correct
        </p>
        <button
          onClick={() => {
            setCurrentIndex(0);
            setAnswers({});
            setShowResults(false);
          }}
          className="btn-primary mt-4"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-sm text-gray-400 mb-2">
          Question {currentIndex + 1} of {questions.length}
        </div>
        <h3 className="text-xl font-semibold mb-6">{current.question}</h3>

        <div className="space-y-3">
          {current.options.map((option, idx) => (
            <label
              key={idx}
              className="flex items-center p-4 border border-white/20 rounded-lg cursor-pointer hover:bg-white/5 transition-all"
            >
              <input
                type="radio"
                name={`question-${currentIndex}`}
                value={option}
                checked={selectedAnswer === option}
                onChange={() => {
                  setAnswers({ ...answers, [currentIndex]: option });
                }}
                className="mr-4"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={selectedAnswer === undefined}
        className="btn-primary w-full disabled:opacity-50"
      >
        {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
      </button>
    </div>
  );
}

// Mindmap Component
function MindmapView({ data }) {
  const renderNode = (node, key, level = 0) => {
    if (typeof node === 'string') {
      return <div key={key} className="text-gray-300">{node}</div>;
    }

    return (
      <div key={key} className={`ml-${level * 4} mb-2`}>
        {Object.entries(node).map(([key, value]) => (
          <div key={key} className="mb-3">
            <div className="font-semibold text-indigo-400">▸ {key}</div>
            {typeof value === 'object' && Object.keys(value).length > 0 && (
              renderNode(value, `${key}-child`, level + 1)
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="prose prose-invert">
      {renderNode(data, 'root')}
    </div>
  );
}
