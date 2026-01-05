import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Users, Play, RefreshCw, ArrowLeft, HelpCircle } from 'lucide-react';
import { Team } from '../types';
import confetti from 'canvas-confetti';
import HelpModal from '../components/HelpModal';

const TeamRevealer: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [setupMode, setSetupMode] = useState(true);
  const [rawInput, setRawInput] = useState("TEAM ALPHA\tJohn, Jane, Doe\nTEAM BETA\tMike, Sarah, Tom\nTEAM OMEGA\tAlex, Sam, Chris");
  const [teams, setTeams] = useState<Team[]>([]);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [currentTeam, setCurrentTeam] = useState<Team | null>(null);
  const [phase, setPhase] = useState<'idle' | 'name' | 'members' | 'done'>('idle');
  const [showHelp, setShowHelp] = useState(false);

  const parseTeams = () => {
    const parsed: Team[] = rawInput.split('\n').filter(line => line.trim()).map((line, idx) => {
      const parts = line.includes('\t') ? line.split('\t') : line.split(':');
      const name = parts[0]?.trim() || `Team ${idx + 1}`;
      const members = parts[1] ? parts[1].split(',').map(m => m.trim()) : [];
      return { id: `t-${idx}`, name, members };
    });
    setTeams(parsed);
    setSetupMode(false);
  };

  const triggerReveal = async () => {
    const available = teams.filter(t => !revealedIds.includes(t.id));
    if (available.length === 0) return;

    const selected = available[Math.floor(Math.random() * available.length)];
    setCurrentTeam(selected);
    setRevealedIds(prev => [...prev, selected.id]);
    setPhase('idle');

    // Sequence
    setTimeout(() => setPhase('name'), 100);
    setTimeout(() => {
        setPhase('members');
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#06b6d4', '#d946ef']
        });
    }, 2000);
    setTimeout(() => setPhase('done'), selected.members.length * 500 + 2500);
  };

  const handleBack = () => {
      if(setupMode) onBack();
      else setSetupMode(true);
  }

  return (
    <div className="h-full flex flex-col bg-[#020617] relative overflow-hidden">
      <HelpModal 
        isOpen={showHelp} 
        onClose={() => setShowHelp(false)}
        title="Team Revealer"
        instructions={`1. Config: Paste your list of teams and members. (Format: TeamName [TAB] Member1, Member2)\n\n2. Reveal: Click 'Execute Reveal' to randomly select a team.\n\n3. Drama: The team name will flash, followed by the members' names appearing with confetti.\n\nUse this to randomly assign order for presentations or to reveal secret teams.`}
      />
      
      {/* Background FX */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 p-6 flex justify-between items-center border-b border-white/10 bg-black/40 backdrop-blur-md">
        <button onClick={handleBack} className="flex items-center text-cyan-400 hover:text-cyan-300 font-bold uppercase tracking-widest text-sm">
          <ArrowLeft size={16} className="mr-2" /> {setupMode ? 'Dashboard' : 'Config'}
        </button>
        <h1 className="font-['Rajdhani'] text-2xl font-bold tracking-[0.2em] text-white">CYBER-BLOOM REVEAL</h1>
        <button onClick={() => setShowHelp(true)} className="text-cyan-400 hover:text-white"><HelpCircle /></button>
      </div>

      <div className="flex-1 relative z-10 p-8 flex items-center justify-center">
        {setupMode ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl bg-slate-900/90 border border-cyan-500/30 p-8 rounded-xl backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.15)]">
            <h2 className="text-cyan-400 font-['Rajdhani'] text-xl font-bold mb-4 uppercase tracking-wider flex items-center">
              <Settings className="mr-2" /> System Configuration
            </h2>
            <label className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">
              Team Data (Format: Name [TAB] Member1, Member2)
            </label>
            <textarea
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              className="w-full h-48 bg-black/50 border border-slate-700 text-cyan-100 p-4 font-mono text-sm rounded-lg focus:outline-none focus:border-cyan-500 transition-colors resize-none mb-6"
            />
            <button
              onClick={parseTeams}
              className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-black font-['Rajdhani'] font-bold text-lg uppercase tracking-widest rounded transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)]"
            >
              Initialize Core
            </button>
          </motion.div>
        ) : (
          <div className="w-full max-w-6xl flex flex-col items-center">
            {/* Stage */}
            <div className="w-full min-h-[500px] bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col items-center justify-center p-12 relative overflow-hidden mb-8">
                
              <AnimatePresence mode='wait'>
                {currentTeam && phase !== 'idle' && (
                  <motion.div key={currentTeam.id} className="text-center">
                    {/* Team Name */}
                    <motion.h2 
                        initial={{ scale: 2, opacity: 0, filter: 'blur(10px)' }}
                        animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                        className="font-['Permanent_Marker'] text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-12 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                    >
                        {currentTeam.name}
                    </motion.h2>
                    
                    {/* Members */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {(phase === 'members' || phase === 'done') && currentTeam.members.map((member, i) => (
                            <motion.div
                                key={i}
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: i * 0.2 }}
                                className="font-['Permanent_Marker'] text-2xl md:text-4xl bg-black/60 border border-purple-500/50 px-8 py-4 rounded text-white shadow-[0_0_20px_rgba(217,70,239,0.2)]"
                            >
                                {member}
                            </motion.div>
                        ))}
                    </div>
                  </motion.div>
                )}
                {!currentTeam && (
                     <div className="text-slate-600 font-['Rajdhani'] text-2xl uppercase tracking-widest">System Ready... Awaiting Input</div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex gap-4">
                <button
                    onClick={triggerReveal}
                    disabled={revealedIds.length === teams.length || (currentTeam !== null && phase !== 'done')}
                    className="px-12 py-4 bg-transparent border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black font-['Rajdhani'] font-bold text-xl uppercase tracking-[0.2em] rounded transition-all disabled:opacity-20 disabled:cursor-not-allowed flex items-center"
                >
                    <Play className="mr-2" /> Execute Reveal
                </button>
                
                {revealedIds.length > 0 && (
                    <button
                        onClick={() => { setRevealedIds([]); setCurrentTeam(null); }}
                        className="px-6 py-4 bg-slate-800 text-slate-400 hover:text-white rounded font-['Rajdhani'] font-bold uppercase tracking-widest transition-colors"
                    >
                        <RefreshCw />
                    </button>
                )}
            </div>
            
            <div className="mt-4 text-slate-500 font-mono text-xs">
                {revealedIds.length} / {teams.length} TEAMS REVEALED
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamRevealer;