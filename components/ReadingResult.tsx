
import React from 'react';
import { TarotReading } from '../types';
import { Sparkles, Scroll, Quote } from 'lucide-react';

interface ReadingResultProps {
  reading: TarotReading;
  onReset: () => void;
}

const ReadingResult: React.FC<ReadingResultProps> = ({ reading, onReset }) => {
  return (
    <div className="max-w-4xl w-full mx-auto space-y-8 animate-in fade-in duration-1000 p-6 bg-slate-900/50 border border-amber-500/20 rounded-3xl backdrop-blur-md">
      <div className="text-center space-y-4">
        <div className="inline-block p-3 bg-amber-500/10 rounded-full mb-2">
          <Sparkles className="w-8 h-8 text-amber-500" />
        </div>
        <h2 className="text-3xl md:text-4xl font-cinzel text-amber-400 font-bold tracking-wider">星启启示录</h2>
        <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto" />
      </div>

      <section className="space-y-4">
        <h3 className="flex items-center gap-2 text-xl font-cinzel text-amber-200">
          <Scroll className="w-5 h-5" /> 整体运势
        </h3>
        <p className="text-slate-300 leading-relaxed font-playfair italic text-lg border-l-4 border-amber-500/30 pl-4">
          "{reading.summary}"
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reading.cardInterpretations.map((interp, idx) => (
          <div key={idx} className="p-5 bg-slate-800/40 rounded-xl border border-slate-700/50 hover:border-amber-500/30 transition-colors">
            <h4 className="text-amber-400 font-cinzel text-sm uppercase tracking-tighter mb-1">{interp.position}</h4>
            <div className="text-lg font-bold text-slate-100 mb-2">{interp.cardName}</div>
            <p className="text-sm text-slate-400 leading-relaxed">{interp.meaning}</p>
          </div>
        ))}
      </div>

      <section className="p-6 bg-amber-500/5 rounded-2xl border-2 border-amber-500/10 space-y-3">
        <h3 className="flex items-center gap-2 text-xl font-cinzel text-amber-400">
          <Quote className="w-5 h-5" /> 灵性指引
        </h3>
        <p className="text-slate-300 font-medium">
          {reading.advice}
        </p>
      </section>

      <div className="flex justify-center pt-8">
        <button 
          onClick={onReset}
          className="px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 font-cinzel font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(245,158,11,0.3)]"
        >
          重新开启命运之轮
        </button>
      </div>
    </div>
  );
};

export default ReadingResult;
