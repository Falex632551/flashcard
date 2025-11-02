
import React, { useState, useEffect } from 'react';

interface FlashcardProps {
  front: string;
  back: string;
}

const Flashcard: React.FC<FlashcardProps> = ({ front, back }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state when card content changes
  useEffect(() => {
    setIsFlipped(false);
  }, [front, back]);

  return (
    <div
      className="w-full max-w-xl h-64 perspective cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full backface-hidden flex items-center justify-center p-6 bg-white border-2 border-black rounded-lg shadow-lg">
          <p className="text-xl md:text-2xl text-center font-semibold">{front}</p>
        </div>
        {/* Back of the card */}
        <div className="absolute w-full h-full backface-hidden flex items-center justify-center p-6 bg-black text-white border-2 border-black rounded-lg shadow-lg rotate-y-180">
          <p className="text-xl md:text-2xl text-center">{back}</p>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
