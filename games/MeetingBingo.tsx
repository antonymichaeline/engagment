import React, { useState } from 'react';
import { ArrowLeft, Check, RefreshCw, Grid, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import HelpModal from '../components/HelpModal';

const PHRASES = [
    "You're on mute", "Can you see my screen?", "Sorry, go ahead", "Can you hear me?", "Background noise",
    "Child or Pet appearance", "Can we take this offline?", "Circle back", "Is [Name] joining?", "Awkward silence",
    "Next slide please", "Hard stop", "Low hanging fruit", "Synergy", "Bandwidth",
    "Deep dive", "Touch base", "Win-win", "Thought leader", "Pivot",
    "Digital transformation", "Best practice", "Moving the needle", "Drill down", "Action item",
    "Let's unpack this", "Think outside the box", "Blue sky thinking", "Paradigm shift", "Scalable",
    "Agile", "Ping me", "At the end of the day", "Boil the ocean", "Alignment",
    "Disconnect", "Value add", "Deliverables", "Timeline", "Granular",
    "Learnings", "Bio break", "Echo", "I think you're frozen", "Can you repeat that?",
    "Let's park that", "In the loop", "Leverage", "Wheelhouse", "Sync up"
];

const MeetingBingo: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [board, setBoard] = useState(PHRASES.slice(0, 24).sort(() => 0.5 - Math.random())); // 24 + free space
  const [checked, setChecked] = useState<boolean[]>(new Array(25).fill(false));
  const [showHelp, setShowHelp] = useState(false);

  // Set center free space
  const getPhrase = (i: number) => {
      if(i === 12) return "FREE SPACE";
      return i > 12 ? board[i-1] : board[i];
  };

  const toggle = (i: number) => {
      const newC = [...checked];
      newC[i] = !newC[i];
      setChecked(newC);
      if(newC[i]) {
         // Check for win logic roughly or just spark joy
         confetti({ particleCount: 30, spread: 50, origin: { x: (i % 5)/5 + 0.1, y: Math.floor(i/5)/5 + 0.2 } });
      }
  };

  const reset = () => {
      setBoard(PHRASES.sort(() => 0.5 - Math.random()).slice(0, 24));
      setChecked(new Array(25).fill(false));
  };

  return (
    <div className="h-full bg-slate-100 flex flex-col text-slate-800 relative font-sans">
      <HelpModal 
        isOpen={showHelp} 
        onClose={() => setShowHelp(false)}
        title="Meeting Bingo"
        instructions={`1. Share Screen: Show this board during a meeting.\n\n2. Listen: If anyone says one of the buzzwords (e.g. 'Synergy' or 'You're on mute'), shout it out!\n\n3. Click: Click the tile to mark it. Get 5 in a row to win!`}
      />
      <div className="bg-white border-b border-slate-200 p-4 flex justify-between items-center shadow-sm z-10">
         <button onClick={onBack} className="text-slate-500 hover:text-slate-900 font-bold flex items-center text-sm"><ArrowLeft size={16} className="mr-2"/> DASHBOARD</button>
         <div className="font-black text-2xl tracking-tighter text-blue-600 flex items-center"><Grid className="mr-2"/> MEETING BINGO</div>
         <div className="flex gap-2">
            <button onClick={() => setShowHelp(true)} className="text-slate-500 hover:text-blue-500"><HelpCircle /></button>
            <button onClick={reset} className="bg-slate-200 hover:bg-slate-300 p-2 rounded-full"><RefreshCw size={20}/></button>
         </div>
      </div>

      <div className="flex-1 p-4 md:p-8 flex items-center justify-center bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]">
          <div className="grid grid-cols-5 gap-2 md:gap-4 w-full max-w-2xl aspect-square">
              {Array.from({length: 25}).map((_, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggle(i)}
                    className={`relative rounded-xl flex items-center justify-center p-1 md:p-2 text-[10px] md:text-sm font-bold text-center leading-tight shadow-md transition-all duration-300 border-2
                        ${i === 12 ? 'bg-blue-500 text-white border-blue-600' : 
                          checked[i] ? 'bg-green-500 text-white border-green-600 rotate-1' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}
                    `}
                  >
                      {getPhrase(i)}
                      {checked[i] && <div className="absolute inset-0 flex items-center justify-center opacity-30"><Check size={48} className="text-white"/></div>}
                  </motion.button>
              ))}
          </div>
      </div>
    </div>
  );
};

export default MeetingBingo;