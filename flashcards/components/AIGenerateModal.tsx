
import React, { useState } from 'react';
import { generateFlashcards } from '../services/geminiService';
import type { Flashcard } from '../types';

interface AIGenerateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerateCards: (cards: Omit<Flashcard, 'id'>[]) => void;
}

const AIGenerateModal: React.FC<AIGenerateModalProps> = ({ isOpen, onClose, onGenerateCards }) => {
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    
    setIsLoading(true);
    setError(null);

    try {
      const newCards = await generateFlashcards(topic, count);
      onGenerateCards(newCards);
      setTopic('');
      onClose();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Generate Cards with AI</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
            <input
              type="text"
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-black focus:border-black"
              placeholder="e.g., Solar System Planets"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="count" className="block text-sm font-medium text-gray-700 mb-1">Number of Cards</label>
            <input
              type="number"
              id="count"
              value={count}
              onChange={(e) => setCount(Math.max(1, parseInt(e.target.value, 10)))}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-black focus:border-black"
              min="1"
              max="20"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors" disabled={isLoading}>Cancel</button>
            <button type="submit" className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors disabled:bg-gray-400" disabled={isLoading}>
              {isLoading ? 'Generating...' : 'Generate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AIGenerateModal;
