import React, { useState } from 'react';
import { ArrowLeft, Gavel, ThumbsUp, ThumbsDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpModal from '../components/HelpModal';

const VibeCourt: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [defendant, setDefendant] = useState("");
  const [verdict, setVerdict] = useState<'guilty' | 'vibes' | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  const slamGavel = (result: 'guilty' | 'vibes') => {
    setVerdict(null);
    setTimeout(() => setVerdict(result), 100);
  };

  return (
    <div className="h-full bg-[#1a120b] flex flex-col items-center relative overflow-hidden font-serif">
      <HelpModal 
        isOpen={showHelp} 
        onClose={() => setShowHelp(false)}
        title="Vibe Court"
        instructions={`1. Accusation: Enter a 'crime' or situation into the box (e.g. 'Replying All to a company email' or 'Eating fish in the microwave').\n\n2. Deliberate: Ask the room to vote or argue their case.\n\n3. Verdict: The Judge (you) clicks 'Bad Vibes' (Guilty) or 'Vibe Check Passed' (Innocent) to slam the gavel.`}
      />
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none"></div>

      <div className="w-full p-6 z-10 flex justify-between items-center bg-[#2c1e12] border-b border-[#4a3423] shadow-lg">
        <button onClick={onBack} className="text-[#d4b483] hover:text-white flex items-center font-bold text-sm tracking-widest uppercase">
            <ArrowLeft size={16} className="mr-2"/> Recess
        </button>
        <h1 className="text-2xl font-bold text-[#d4b483] tracking-widest uppercase flex items-center">
            <Gavel className="mr-3" /> Vibe Court
        </h1>
        <button onClick={() => setShowHelp(true)} className="text-[#d4b483] hover:text-white"><HelpCircle /></button>
      </div>

      <div className="flex-1 w-full max-w-4xl flex flex-col items-center justify-center p-8 z-10">
        
        <div className="w-full bg-[#2c1e12] p-8 rounded-lg border-4 border-[#4a3423] shadow-2xl mb-12 relative">
            <label className="block text-[#8c705f] text-xs font-bold uppercase tracking-widest mb-2">The Defendant / The Accusation</label>
            <input 
                value={defendant}
                onChange={(e) => setDefendant(e.target.value)}
                placeholder="e.g. Using 'Reply All' on a company-wide email..."
                className="w-full bg-[#1a120b] border border-[#4a3423] p-4 text-[#eaddcf] text-2xl font-serif rounded focus:outline-none focus:border-[#d4b483]"
            />
        </div>

        <div className="flex gap-12 w-full justify-center">
             <button 
                onClick={() => slamGavel('guilty')}
                className="group relative w-48 h-48 bg-[#3f1818] rounded-full border-4 border-[#5c2b2b] shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:translate-y-2 transition-all flex flex-col items-center justify-center hover:bg-[#4a1c1c]"
            >
                <ThumbsDown size={48} className="text-red-500 mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-red-200 font-bold uppercase tracking-widest text-sm">Bad Vibes</span>
            </button>

            <button 
                onClick={() => slamGavel('vibes')}
                className="group relative w-48 h-48 bg-[#183f1f] rounded-full border-4 border-[#2b5c36] shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:translate-y-2 transition-all flex flex-col items-center justify-center hover:bg-[#1c4a26]"
            >
                <ThumbsUp size={48} className="text-green-500 mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-green-200 font-bold uppercase tracking-widest text-sm">Vibe Check Passed</span>
            </button>
        </div>

        <AnimatePresence>
            {verdict && (
                <motion.div 
                    initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-none"
                >
                    <div className={`p-12 border-8 rounded-xl text-center shadow-[0_0_100px_rgba(0,0,0,0.8)] -rotate-6 ${verdict === 'guilty' ? 'border-red-600 bg-red-950 text-red-500' : 'border-green-600 bg-green-950 text-green-500'}`}>
                        <div className="text-9xl font-black font-serif uppercase tracking-tighter drop-shadow-lg">
                            {verdict === 'guilty' ? 'GUILTY' : 'VIBES'}
                        </div>
                        <div className="text-2xl font-bold uppercase tracking-widest text-white mt-4">
                            {verdict === 'guilty' ? 'SENTENCED TO NO COFFEE' : 'PROMOTED TO CHIEF VIBE OFFICER'}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default VibeCourt;