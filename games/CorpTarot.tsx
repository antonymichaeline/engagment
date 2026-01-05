import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Eye, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpModal from '../components/HelpModal';

const CARDS = [
    { title: "The Micromanager", desc: "A looming presence watches your every click. Represents scrutiny and lack of trust.", reverse: "Freedom from oversight." },
    { title: "The Reply All", desc: "Chaos ensues from a single mistake. Represents overwhelming noise and miscommunication.", reverse: "Clarified communication." },
    { title: "The Pizza Party", desc: "A hollow reward for hard labor. Represents morale boosts that miss the mark.", reverse: "Genuine appreciation." },
    { title: "The 4:59 PM Meeting", desc: "Disrespect of boundaries. Represents unexpected obstacles late in the cycle.", reverse: "Time management mastery." },
    { title: "The Promotion", desc: "Ascension and recognition. Represents growth and new responsibilities.", reverse: "Imposter syndrome." },
    { title: "The Out of Office", desc: "Rest and disconnection. Represents necessary breaks and recharge.", reverse: "Burnout approaching." },
    { title: "The Legacy Code", desc: "Structures of the past haunting the present. Represents technical debt.", reverse: "Modernization." },
    { title: "The IPO", desc: "Great fortune or great risk. Represents a major turning point.", reverse: "Market crash." },
];

const CorpTarot: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [reading, setReading] = useState<{card: typeof CARDS[0], reversed: boolean}[]>([]);
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);
  const [showHelp, setShowHelp] = useState(false);

  const deal = () => {
    const shuffled = [...CARDS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3).map(c => ({
        card: c,
        reversed: Math.random() > 0.8
    }));
    setReading(selected);
    setRevealed([false, false, false]);
  };

  const reveal = (idx: number) => {
      const newR = [...revealed];
      newR[idx] = true;
      setRevealed(newR);
  }

  return (
    <div className="h-full bg-[#1e1024] flex flex-col items-center relative overflow-hidden font-serif text-[#e9d5ff]">
      <HelpModal 
        isOpen={showHelp} 
        onClose={() => setShowHelp(false)}
        title="Corporate Tarot"
        instructions={`1. Focus: Ask the team to focus on a question about the company's future or a specific project.\n\n2. Deal: Click 'Consult the Oracle'. Three cards will be dealt representing the Past, Present, and Future.\n\n3. Reveal: Click each card to flip it over and read the corporate prophecy.`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.2)_0%,transparent_70%)]"></div>
      
      <div className="w-full z-10 p-6 flex justify-between items-center">
        <button onClick={onBack} className="text-purple-300 hover:text-white flex items-center text-sm tracking-widest uppercase font-bold"><ArrowLeft size={16} className="mr-2"/> Leave Sanctuary</button>
        <h1 className="text-3xl font-bold tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 uppercase">Corp Tarot</h1>
        <button onClick={() => setShowHelp(true)} className="text-purple-300 hover:text-white"><HelpCircle /></button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-6xl p-8 z-10">
        
        {reading.length === 0 ? (
            <div className="text-center">
                <div className="w-64 h-96 bg-purple-900/20 border-2 border-purple-500/30 rounded-xl mb-8 mx-auto flex items-center justify-center animate-pulse shadow-[0_0_50px_rgba(168,85,247,0.2)]">
                    <Sparkles size={48} className="text-purple-400" />
                </div>
                <button onClick={deal} className="px-12 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xl uppercase tracking-widest rounded-full shadow-[0_0_30px_rgba(147,51,234,0.4)] transition-all hover:scale-105">
                    Consult the HR Oracle
                </button>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                {['PAST', 'PRESENT', 'FUTURE'].map((time, i) => (
                    <div key={i} className="flex flex-col items-center">
                        <div className="text-purple-400 font-bold tracking-widest mb-4 text-sm uppercase">{time}</div>
                        <div 
                            onClick={() => reveal(i)}
                            className="w-full aspect-[2/3] max-w-[300px] perspective-1000 cursor-pointer group"
                        >
                            <motion.div 
                                className="relative w-full h-full transition-all duration-700 preserve-3d"
                                animate={{ rotateY: revealed[i] ? 180 : 0 }}
                            >
                                {/* Back of Card */}
                                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-purple-900 to-slate-900 border-2 border-purple-500/50 rounded-xl flex items-center justify-center shadow-xl group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                                    <div className="w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                                    <Eye className="absolute text-purple-500/50" size={64} />
                                </div>

                                {/* Front of Card */}
                                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#120816] border-2 border-pink-500/50 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(236,72,153,0.2)]">
                                    <div className={`text-xl font-bold text-pink-200 mb-2 uppercase ${reading[i].reversed ? 'rotate-180 text-red-300' : ''}`}>
                                        {reading[i].card.title}
                                    </div>
                                    <div className="w-full h-px bg-purple-800 my-4"></div>
                                    <div className="text-sm text-purple-200 leading-relaxed mb-4">
                                        {reading[i].card.desc}
                                    </div>
                                    {reading[i].reversed && (
                                        <div className="text-xs text-red-400 font-bold uppercase border border-red-900/50 bg-red-900/10 px-2 py-1 rounded">
                                            Reversed: {reading[i].card.reverse}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                ))}
            </div>
        )}
        
        {reading.length > 0 && (
             <button onClick={deal} className="mt-12 text-purple-400 hover:text-white flex items-center text-sm uppercase font-bold tracking-widest opacity-50 hover:opacity-100 transition-opacity">
                <Sparkles size={16} className="mr-2" /> Draw Again
             </button>
        )}

      </div>
    </div>
  );
};

export default CorpTarot;