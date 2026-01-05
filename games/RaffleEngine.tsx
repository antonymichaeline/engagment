import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Award, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import HelpModal from '../components/HelpModal';

interface Winner {
    name: string;
    rank: number;
}

const RaffleEngine: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [setupMode, setSetupMode] = useState(true);
  const [pool, setPool] = useState<string[]>([]);
  const [rawText, setRawText] = useState("Sarah Connor\nRick Deckard\nEllen Ripley\nMarty McFly");
  const [prizeCount, setPrizeCount] = useState(3);
  const [currentTier, setCurrentTier] = useState(0);
  const [displayName, setDisplayName] = useState("SYSTEM READY");
  const [winners, setWinners] = useState<Winner[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const init = () => {
      const p = rawText.split('\n').map(s => s.trim()).filter(s => s);
      if(p.length < 2) return alert("Need more participants");
      setPool(p);
      setSetupMode(false);
      setCurrentTier(prizeCount);
  };

  const draw = () => {
      if(isDrawing || currentTier === 0) return;
      setIsDrawing(true);
      
      const duration = 3000;
      const interval = 50;
      const start = Date.now();

      const timer = setInterval(() => {
          const r = Math.floor(Math.random() * pool.length);
          setDisplayName(pool[r]);
          if(Date.now() - start > duration) {
              clearInterval(timer);
              finalizeDraw();
          }
      }, interval);
  };

  const finalizeDraw = () => {
      const winnerIndex = Math.floor(Math.random() * pool.length);
      const winnerName = pool[winnerIndex];
      const newPool = [...pool];
      newPool.splice(winnerIndex, 1);
      
      setPool(newPool);
      setDisplayName(winnerName);
      setWinners(prev => [{name: winnerName, rank: currentTier}, ...prev]);
      setCurrentTier(prev => prev - 1);
      setIsDrawing(false);
      
      if(currentTier === 1) {
          confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
      }
  };

  return (
    <div className="h-full bg-[#050b14] flex flex-col text-cyan-50 font-['Orbitron'] overflow-hidden relative">
      <HelpModal 
        isOpen={showHelp} 
        onClose={() => setShowHelp(false)}
        title="Raffle Engine"
        instructions={`1. Config: Paste your list of participants (e.g., from an Excel sheet or Zoom chat). Set the number of prizes.\n\n2. Extract: Click 'Extract Winner' to start the randomization engine.\n\n3. Winners: The system will pull winners one by one, starting from the lowest rank (3rd Place) up to the Grand Prize (1st Place).`}
      />
      
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,247,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,247,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 p-6 flex justify-between items-center bg-[#0a1525] border-b border-cyan-500/30 shadow-[0_0_20px_rgba(0,247,255,0.1)]">
        <button onClick={onBack} className="text-cyan-400 hover:text-white flex items-center text-sm font-bold tracking-widest"><ArrowLeft size={16} className="mr-2"/> ABORT</button>
        <h1 className="text-2xl font-bold tracking-[0.3em] text-cyan-400 drop-shadow-[0_0_10px_rgba(0,247,255,0.5)]">QUANTUM RAFFLE</h1>
        <button onClick={() => setShowHelp(true)} className="text-cyan-400 hover:text-white"><HelpCircle /></button>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        {setupMode ? (
           <motion.div initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} className="bg-[#0a1525] p-8 border-2 border-cyan-500 rounded-xl shadow-[0_0_40px_rgba(0,247,255,0.15)] w-full max-w-lg">
               <h2 className="text-xl mb-6 flex items-center"><Cpu className="mr-2 text-magenta-500"/> INITIALIZE SEQUENCE</h2>
               <textarea value={rawText} onChange={e => setRawText(e.target.value)} className="w-full h-40 bg-black/40 border border-slate-700 text-cyan-100 p-4 font-mono text-sm rounded mb-4 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_15px_rgba(0,247,255,0.3)]" placeholder="Paste names here..."></textarea>
               <div className="mb-6">
                   <label className="text-xs text-slate-400 tracking-widest block mb-2">PRIZE COUNT</label>
                   <input type="number" min="1" value={prizeCount} onChange={e => setPrizeCount(parseInt(e.target.value))} className="w-full bg-black/40 border border-slate-700 text-cyan-100 p-3 font-mono text-center text-xl rounded focus:border-cyan-400 focus:outline-none" />
               </div>
               <button onClick={init} className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-lg tracking-widest clip-path-polygon transition-all transform hover:scale-[1.02]">
                   ENGAGE ENGINE
               </button>
           </motion.div>
        ) : (
            <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
                
                {/* Core */}
                <div className="lg:col-span-2 bg-[#0a1525] border border-cyan-500/30 rounded-2xl p-8 flex flex-col items-center justify-center relative shadow-[inset_0_0_50px_rgba(0,247,255,0.05)]">
                    <div className="text-amber-400 tracking-widest text-lg font-bold mb-8">
                        {currentTier > 0 ? `TARGETING: ${currentTier}${currentTier===1?'st':currentTier===2?'nd':currentTier===3?'rd':'th'} PLACE` : 'SEQUENCE COMPLETE'}
                    </div>
                    
                    <div className="w-full h-48 bg-black/60 border-y-2 border-cyan-500 flex items-center justify-center overflow-hidden relative mb-12">
                        <div className={`absolute inset-0 bg-cyan-400/10 ${isDrawing ? 'animate-pulse' : ''}`}></div>
                        <h2 className={`text-4xl md:text-6xl font-bold text-cyan-100 z-10 text-center ${isDrawing ? 'blur-[1px]' : 'drop-shadow-[0_0_20px_rgba(0,247,255,0.8)]'}`}>
                            {displayName}
                        </h2>
                    </div>

                    {currentTier > 0 && (
                        <button 
                            onClick={draw} 
                            disabled={isDrawing}
                            className="px-12 py-5 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-500 text-black font-black text-xl tracking-widest clip-path-polygon transition-all shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_50px_rgba(6,182,212,0.6)]"
                        >
                            {isDrawing ? 'COMPUTING...' : 'EXTRACT WINNER'}
                        </button>
                    )}
                </div>

                {/* Log */}
                <div className="bg-[#0a1525] border border-cyan-500/30 rounded-2xl p-6 flex flex-col overflow-hidden">
                    <h3 className="text-cyan-400 border-b border-cyan-500/30 pb-4 mb-4 font-bold tracking-widest text-center">EXTRACTION LOG</h3>
                    <div className="flex-1 overflow-y-auto space-y-3">
                        {winners.map((w, i) => (
                            <motion.div key={i} initial={{x: 20, opacity: 0}} animate={{x: 0, opacity: 1}} className={`p-4 border-l-4 ${w.rank === 1 ? 'border-amber-400 bg-amber-400/10' : 'border-cyan-500 bg-cyan-500/10'}`}>
                                <div className={`text-xs font-bold ${w.rank === 1 ? 'text-amber-400' : 'text-cyan-400'}`}>RANK: {w.rank}</div>
                                <div className="text-lg text-white">{w.name}</div>
                            </motion.div>
                        ))}
                        {winners.length === 0 && <div className="text-slate-600 text-center mt-10 text-sm">NO DATA EXTRACTED</div>}
                    </div>
                </div>

            </div>
        )}
      </div>
    </div>
  );
};

export default RaffleEngine;