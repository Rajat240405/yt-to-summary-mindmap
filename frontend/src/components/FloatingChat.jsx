import React, { useState } from 'react';

export default function FloatingChat({ embeddedChunks }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!currentMessage.trim()) return;

    // Add user message
    const userMessage = { role: 'user', content: currentMessage };
    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/analyze/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentMessage,
          embeddedChunks
        })
      });

      const data = await response.json();
      const aiMessage = { 
        role: 'assistant', 
        content: data.data?.answer || 'Unable to generate response' 
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = { 
        role: 'assistant', 
        content: `Error: ${error.message}` 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!embeddedChunks) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {isOpen && (
        <div className="card w-80 h-96 mb-4 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Chat with Video</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto mb-4 space-y-3">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`p-2 rounded ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 ml-auto max-w-xs' 
                    : 'bg-gray-700 mr-auto max-w-xs'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
              </div>
            ))}
            {isLoading && (
              <div className="text-center text-gray-400 text-sm">⏳ Thinking...</div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              placeholder="Ask about the video..."
              className="flex-1 px-3 py-2 bg-gray-700 rounded text-sm focus:outline-none"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary px-3 py-2 text-sm"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-primary w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110"
      >
        💬
      </button>
    </div>
  );
}
