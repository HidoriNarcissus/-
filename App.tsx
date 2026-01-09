
import React, { useState, useCallback, useMemo } from 'react';
import { Spread, DrawnCard, TarotReading, TarotCardData } from './types';
import { SPREADS, TAROT_CARDS } from './constants';
import { generateTarotReading } from './services/geminiService';
import Card from './components/Card';
import ReadingResult from './components/ReadingResult';
import { Stars, Sparkles, ChevronRight, Loader2, Info, RefreshCcw } from 'lucide-react';

const App: React.FC = () => {
  const [selectedSpread, setSelectedSpread] = useState<Spread | null>(null);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isLoadingReading, setIsLoadingReading] = useState(false);
  const [reading, setReading] = useState<TarotReading | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectSpread = (spread: Spread) => {
    setSelectedSpread(spread);
    setDrawnCards([]);
    setReading(null);
    setError(null);
  };

  const handleDrawCards = async () => {
    if (!selectedSpread || isDrawing || drawnCards.length > 0) return;
    
    setIsDrawing(true);
    const results: DrawnCard[] = [];
    const usedIndices = new Set<number>();

    for (let i = 0; i < selectedSpread.positions.length; i++) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * TAROT_CARDS.length);
      } while (usedIndices.has(randomIndex));
      
      usedIndices.add(randomIndex);
      
      results.push({
        card: TAROT_CARDS[randomIndex],
        position: selectedSpread.positions[i],
        isReversed: Math.random() > 0.7 
      });
      
      setDrawnCards([...results]);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    setIsDrawing(false);
    fetchReading(results);
  };

  const fetchReading = async (cards: DrawnCard[]) => {
    if (!selectedSpread) return;
    setIsLoadingReading(true);
    setError(null);
    try {
      const result = await generateTarotReading(selectedSpread.name, cards);
      setReading(result);
    } catch (err: any) {
      setError(err.message || "占卜仪式中断。");
    } finally {
      setIsLoadingReading(false);
    }
  };

  const resetAll = () => {
    setSelectedSpread(null);
    setDrawnCards([]);
    setReading(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#050508] text-slate-200 selection:bg-amber-500/30 overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-900/30 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-900/30 rounded-full blur-[160px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30" />
      </div>

      <header className="relative z-10 pt-10 pb-6 px-4 text-center">
        <button onClick={resetAll} className="inline-flex items-center gap-2 group mb-6">
          <div className="relative">
            <Stars className="w-8 h-8 text-amber-500 transition-transform group-hover:rotate-180 duration-1000" />
            <div className="absolute inset-0 bg-amber-500/20 blur-lg rounded-full animate-pulse" />
          </div>
          <h1 className="text-3xl md:text-5xl font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-400 to-amber-700 tracking-[0.1em]">
            CELESTIAL TAROT
          </h1>
          <div className="relative">
            <Stars className="w-8 h-8 text-amber-500 transition-transform group-hover:rotate-180 duration-1000" />
            <div className="absolute inset-0 bg-amber-500/20 blur-lg rounded-full animate-pulse" />
          </div>
        </button>
        <p className="text-amber-100/40 font-playfair italic text-lg tracking-wide">冥思你的困惑，触碰命运之牌</p>
      </header>

      <main className="relative z-10 container mx-auto px-4 pb-32">
        {!selectedSpread ? (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {SPREADS.map((spread) => (
              <button
                key={spread.id}
                onClick={() => handleSelectSpread(spread)}
                className="group relative p-8 bg-slate-900/20 border border-slate-800/50 rounded-[2rem] text-left transition-all hover:bg-slate-800/40 hover:border-amber-500/30 hover:shadow-[0_0_50px_rgba(245,158,11,0.05)] overflow-hidden backdrop-blur-md"
              >
                <div className="absolute -top-4 -right-4 p-8 opacity-5 group-hover:opacity-15 transition-all duration-700 group-hover:scale-125">
                  <Sparkles className="w-24 h-24 text-amber-500" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-cinzel text-amber-400 mb-3 group-hover:translate-x-1 transition-transform">{spread.name}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 font-playfair">{spread.description}</p>
                  <div className="flex items-center gap-2 text-amber-600/80 text-[10px] font-bold tracking-[0.3em] uppercase transition-colors group-hover:text-amber-400">
                    <span>开始占卜</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-16">
            {/* Control Bar */}
            <div className="flex items-center justify-between max-w-5xl mx-auto bg-slate-950/40 px-6 py-4 rounded-full border border-slate-800/50 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center gap-4">
                <button 
                  onClick={resetAll} 
                  className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors text-[10px] font-cinzel tracking-widest uppercase"
                >
                  <RefreshCcw className="w-3 h-3" /> 返回
                </button>
                <div className="h-4 w-[1px] bg-slate-800" />
                <h2 className="text-amber-500/80 font-cinzel tracking-[0.2em] text-[10px] uppercase">{selectedSpread.name}</h2>
              </div>
              
              {!drawnCards.length && (
                <button 
                  onClick={handleDrawCards}
                  disabled={isDrawing}
                  className="px-8 py-2 bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 rounded-full font-cinzel text-[10px] font-bold tracking-widest uppercase hover:scale-105 transition-transform active:scale-95 disabled:opacity-50"
                >
                  {isDrawing ? '仪式进行中' : '开启命运'}
                </button>
              )}
            </div>

            {/* Deck & Draw Area */}
            <div className="flex flex-col items-center gap-12 min-h-[400px]">
              {drawnCards.length === 0 && (
                <div className="relative group cursor-pointer py-12" onClick={handleDrawCards}>
                  <div className="absolute inset-0 bg-amber-500/5 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                  <div className="flex -space-x-16 md:-space-x-20 hover:-space-x-12 transition-all duration-700 ease-out">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-32 h-52 md:w-48 md:h-80 border-2 border-amber-900/30 rounded-2xl bg-slate-950 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden rotate-[-5deg] transition-transform hover:translate-y-[-20px] hover:rotate-[0deg]">
                         <img src="https://raw.githubusercontent.com/K-at-A/tarot-api/master/static/cards/back.jpg" className="w-full h-full object-cover opacity-40 grayscale-[0.2]" alt="Back" />
                      </div>
                    ))}
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                     <div className="p-4 bg-slate-950/80 rounded-full border border-amber-500/20 backdrop-blur-md shadow-2xl">
                        <Sparkles className="w-8 h-8 text-amber-500" />
                     </div>
                  </div>
                </div>
              )}

              {drawnCards.length > 0 && (
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 px-4 animate-in fade-in zoom-in-95 duration-1000">
                  {drawnCards.map((dc, idx) => (
                    <Card 
                      key={idx}
                      card={dc.card}
                      isFlipped={true}
                      isReversed={dc.isReversed}
                      positionLabel={dc.position}
                      delay={idx * 300}
                      highlighted={!!reading}
                    />
                  ))}
                  {/* Placeholders for remaining positions */}
                  {Array.from({ length: selectedSpread.positions.length - drawnCards.length }).map((_, i) => (
                    <Card 
                      key={`placeholder-${i}`}
                      isFlipped={false}
                      isReversed={false}
                      positionLabel={selectedSpread.positions[drawnCards.length + i]}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Reading Content */}
            <div className="max-w-5xl mx-auto">
              {isLoadingReading && (
                <div className="flex flex-col items-center justify-center gap-8 py-20 animate-in fade-in duration-700">
                  <div className="relative">
                    <Loader2 className="w-16 h-16 text-amber-500 animate-spin" />
                    <div className="absolute inset-0 bg-amber-500/20 blur-xl animate-pulse" />
                  </div>
                  <div className="text-center space-y-4">
                    <p className="text-amber-400 font-cinzel text-2xl tracking-[0.2em] animate-pulse">连接星辰能量中</p>
                    <p className="text-slate-500 text-sm font-playfair italic max-w-sm mx-auto">Gemini 正在感应塔罗之镜中的奥秘，为您编织命运的图景</p>
                  </div>
                </div>
              )}

              {reading && (
                <div className="animate-in fade-in slide-in-from-top-12 duration-1000">
                  <ReadingResult reading={reading} onReset={resetAll} />
                </div>
              )}

              {error && (
                <div className="max-w-md mx-auto p-6 bg-red-950/20 border border-red-500/30 rounded-3xl flex items-start gap-4 text-red-200 backdrop-blur-md">
                  <Info className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div className="space-y-2">
                    <p className="font-cinzel text-lg tracking-widest uppercase">仪式受阻</p>
                    <p className="text-sm opacity-70 leading-relaxed font-playfair">{error}</p>
                    <button 
                      onClick={() => fetchReading(drawnCards)} 
                      className="mt-4 px-4 py-1.5 border border-red-500/50 rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-red-500/10 transition-colors"
                    >
                      重新尝试连接
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 w-full z-20 py-4 px-8 bg-slate-950/60 backdrop-blur-xl border-t border-slate-800/30 flex justify-between items-center">
        <div className="text-[9px] text-slate-500 font-cinzel tracking-[0.3em] uppercase">
          &copy; MMXXIV Celestial Tarot • Cosmic Insights by Gemini
        </div>
        <div className="flex items-center gap-3">
          <div className="text-[9px] text-amber-500/60 font-cinzel tracking-widest uppercase">System Active</div>
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,1)]" />
        </div>
      </footer>
    </div>
  );
};

export default App;
