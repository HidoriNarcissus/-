
import React from 'react';
import { getCardImageUrl, CARD_BACK_IMAGE } from '../constants';
import { TarotCardData } from '../types';

interface CardProps {
  card?: TarotCardData;
  isFlipped: boolean;
  isReversed: boolean;
  onClick?: () => void;
  positionLabel?: string;
  delay?: number;
  highlighted?: boolean;
}

const Card: React.FC<CardProps> = ({ card, isFlipped, isReversed, onClick, positionLabel, delay = 0, highlighted = false }) => {
  return (
    <div 
      className={`flex flex-col items-center gap-2 group cursor-pointer transition-all duration-500 ${highlighted ? 'scale-105' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={onClick}
    >
      <div className={`relative w-40 h-64 md:w-48 md:h-80 [perspective:1000px] ${highlighted ? 'z-20' : 'z-10'}`}>
        {/* Outer Glow Effect for Flipped Cards */}
        {isFlipped && (
          <div className="absolute -inset-2 bg-amber-500/20 blur-xl rounded-2xl animate-pulse" />
        )}
        
        <div 
          className={`relative w-full h-full transition-all duration-1000 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
        >
          {/* Back of the card */}
          <div className="absolute inset-0 w-full h-full [backface-visibility:hidden]">
            <div className="w-full h-full rounded-xl border-4 border-amber-500/30 overflow-hidden shadow-2xl bg-[#0a0a10]">
              <img 
                src={CARD_BACK_IMAGE} 
                alt="Card Back" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/80 to-transparent flex items-center justify-center">
                <div className="w-16 h-16 border-2 border-amber-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <span className="text-amber-500/40 text-2xl font-cinzel">?</span>
                </div>
              </div>
            </div>
          </div>

          {/* Front of the card */}
          <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
            {card && (
              <div className={`w-full h-full rounded-xl border-4 ${highlighted ? 'border-amber-400' : 'border-amber-500/40'} overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] bg-white ${isReversed ? 'rotate-180' : ''} transition-colors duration-500`}>
                <img 
                  src={getCardImageUrl(card.image)} 
                  alt={card.name} 
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-lg pointer-events-none" />
              </div>
            )}
          </div>
        </div>
      </div>
      
      {positionLabel && (
        <span className={`text-[10px] md:text-xs font-cinzel tracking-[0.2em] uppercase text-center mt-3 max-w-[120px] transition-colors ${highlighted ? 'text-amber-400' : 'text-amber-200/50'}`}>
          {positionLabel}
        </span>
      )}
      
      {isFlipped && card && (
        <span className="text-sm font-cinzel text-amber-500 font-bold animate-in fade-in slide-in-from-bottom-2 duration-700">
          {card.name}
          {isReversed && <span className="ml-1 text-[10px] opacity-70">(逆位)</span>}
        </span>
      )}
    </div>
  );
};

export default Card;
