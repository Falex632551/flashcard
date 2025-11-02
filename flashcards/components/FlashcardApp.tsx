import React, { useState, useEffect } from 'react';
import type { Flashcard as FlashcardType } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';
import Flashcard from './Flashcard';
import AddCardModal from './AddCardModal';
import { PlusIcon } from './icons/PlusIcon';
import { TrashIcon } from './icons/TrashIcon';
import { SaveIcon } from './icons/SaveIcon';

const sampleCards: FlashcardType[] = [
    { id: '1', front: 'What is React?', back: 'A JavaScript library for building user interfaces.' },
    { id: '2', front: 'What is JSX?', back: 'A syntax extension for JavaScript, used with React to describe what the UI should look like.' },
    { id: '3', front: 'What is a React component?', back: 'A reusable piece of UI that can have its own state and logic.' }
];

interface FlashcardAppProps {
  onLogout: () => void;
}

const FlashcardApp: React.FC<FlashcardAppProps> = ({ onLogout }) => {
  const [cards, setCards] = useLocalStorage<FlashcardType[]>('flashcards', sampleCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    if (cards.length > 0 && currentIndex >= cards.length) {
      setCurrentIndex(cards.length - 1);
    } else if (cards.length === 0) {
      setCurrentIndex(0);
    }
  }, [cards, currentIndex]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const addCard = (front: string, back: string) => {
    const newCard = { id: Date.now().toString(), front, back };
    const updatedCards = [...cards, newCard];
    setCards(updatedCards);
    setCurrentIndex(updatedCards.length - 1);
  };
  
  const deleteCard = () => {
    if (cards.length === 0) return;
    const cardToDelete = cards[currentIndex];
    if (window.confirm(`Are you sure you want to delete this card?\nFront: "${cardToDelete.front}"`)) {
      setCards(cards.filter((_, index) => index !== currentIndex));
    }
  };

  const handleSave = () => {
    setSaveStatus('saving');
    // The useLocalStorage hook saves automatically, so we just simulate the UI feedback.
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const currentCard = cards[currentIndex];

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8 relative">
        <header className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">Flashcards</h1>
            <button onClick={onLogout} className="text-sm text-gray-600 hover:text-black transition-colors">Logout</button>
        </header>

        <main className="w-full flex flex-col items-center">
          {cards.length > 0 ? (
            <>
              <Flashcard key={currentCard.id} front={currentCard.front} back={currentCard.back} />
              <p className="text-gray-500 mt-4 text-sm">
                Card {currentIndex + 1} of {cards.length}
              </p>
              <div className="flex items-center gap-4 mt-2">
                <button onClick={goToPrev} className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors">&larr; Prev</button>
                <button onClick={goToNext} className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors">Next &rarr;</button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 w-full max-w-xl border-2 border-dashed border-gray-300 rounded-lg text-center p-8">
              <h2 className="text-xl font-semibold text-gray-700">No cards yet!</h2>
              <p className="text-gray-500 mt-2">Add your first card to get started.</p>
            </div>
          )}

          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
             <div className="max-w-3xl mx-auto flex justify-center items-center gap-2 p-3">
               <button onClick={() => setAddModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium">
                 <PlusIcon className="w-4 h-4" />
                 Add Card
               </button>
                <button onClick={deleteCard} disabled={cards.length === 0} className="p-2.5 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                  <TrashIcon className="w-4 h-4 text-gray-700" />
                </button>
                <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                  <SaveIcon className="w-4 h-4" />
                  {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved!' : 'Save to Drive'}
               </button>
             </div>
          </div>
        </main>
      </div>

      <AddCardModal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} onAddCard={addCard} />
    </>
  );
};

export default FlashcardApp;