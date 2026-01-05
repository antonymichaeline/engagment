import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, Users } from 'lucide-react';
import { GameRoute } from '../types';

interface GameCardProps {
  game: GameRoute;
  onClick: (id: string) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onClick }) => {
  const [plays, setPlays] = useState(0);

  useEffect(() => {
    const count = parseInt(localStorage.getItem(`plays-${game.id}`) || '0');
    setPlays(count);
  }, [game.id]);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="relative group cursor-pointer h-52 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden"
      onClick={() => onClick(game.id)}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
      
      <div className="p-6 h-full flex flex-col relative z-10">
        <div className="flex justify-between items-start mb-4">
            <div className={`w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg border border-white/5`}>
            <game.icon size={24} />
            </div>
            <div className="flex flex-col items-end gap-2">
                {game.isTeam && (
                    <div className="flex items-center text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/50 border border-cyan-900 px-2 py-1 rounded-full tracking-wider">
                        <Users size={10} className="mr-1" /> Team Event
                    </div>
                )}
                {plays > 0 && (
                    <div className="flex items-center text-xs text-slate-600 font-mono bg-black/20 px-2 py-1 rounded-full">
                        <Eye size={10} className="mr-1" /> {plays}
                    </div>
                )}
            </div>
        </div>
        
        <h3 className="text-xl font-bold font-['Rajdhani'] uppercase tracking-wider text-white leading-tight">
          {game.title}
        </h3>

        {/* Description reveals on hover */}
        <div className="absolute inset-0 bg-slate-900/95 p-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-slate-300 text-sm leading-relaxed font-medium">
                {game.description}
            </p>
            <div className={`mt-4 flex items-center text-xs font-bold uppercase tracking-widest bg-gradient-to-r ${game.color} bg-clip-text text-transparent`}>
                Launch Game <ArrowRight size={14} className="ml-2 text-white" />
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default GameCard;