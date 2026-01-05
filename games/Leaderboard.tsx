import React, { useState, useEffect } from 'react';
import { ArrowLeft, Trophy, Plus, Minus, Save, Trash2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TeamScore {
    id: string;
    name: string;
    score: number;
}

const Leaderboard: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [teams, setTeams] = useState<TeamScore[]>([]);
    const [newName, setNewName] = useState("");

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('hr-nexus-leaderboard');
        if (saved) {
            setTeams(JSON.parse(saved));
        } else {
            setTeams([
                { id: '1', name: 'Alpha Team', score: 0 },
                { id: '2', name: 'Beta Squad', score: 0 },
                { id: '3', name: 'The Innovators', score: 0 },
                { id: '4', name: 'Coffee Lovers', score: 0 }
            ]);
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('hr-nexus-leaderboard', JSON.stringify(teams));
    }, [teams]);

    const addTeam = () => {
        if (!newName.trim()) return;
        setTeams([...teams, { id: Date.now().toString(), name: newName, score: 0 }]);
        setNewName("");
    };

    const updateScore = (id: string, delta: number) => {
        setTeams(teams.map(t => t.id === id ? { ...t, score: Math.max(0, t.score + delta) } : t));
    };

    const removeTeam = (id: string) => {
        setTeams(teams.filter(t => t.id !== id));
    };

    const resetScores = () => {
        if(window.confirm("Reset all scores to 0?")) {
            setTeams(teams.map(t => ({ ...t, score: 0 })));
        }
    };

    return (
        <div className="h-full bg-slate-900 flex flex-col p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
            
            <div className="flex justify-between items-center mb-8 z-10">
                <button onClick={onBack} className="flex items-center text-slate-400 hover:text-white font-bold uppercase tracking-widest text-sm">
                    <ArrowLeft size={16} className="mr-2"/> Dashboard
                </button>
                <h1 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
                    <Trophy className="text-yellow-500" /> Event Leaderboard
                </h1>
                <button onClick={resetScores} className="flex items-center text-slate-400 hover:text-red-400 text-xs font-bold uppercase tracking-widest">
                    <RefreshCw size={14} className="mr-2"/> Reset Scores
                </button>
            </div>

            <div className="flex-1 flex gap-8 z-10">
                {/* Score List */}
                <div className="flex-1 overflow-y-auto pr-4">
                    <div className="space-y-4">
                        <AnimatePresence>
                            {teams.sort((a,b) => b.score - a.score).map((team, index) => (
                                <motion.div 
                                    key={team.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className={`p-6 rounded-xl border-l-8 shadow-lg flex items-center justify-between ${index === 0 ? 'bg-yellow-900/20 border-yellow-500' : 'bg-slate-800 border-slate-600'}`}
                                >
                                    <div className="flex items-center gap-6">
                                        <div className={`text-2xl font-black w-12 text-center ${index === 0 ? 'text-yellow-500' : 'text-slate-500'}`}>
                                            #{index + 1}
                                        </div>
                                        <div>
                                            <div className="text-xl font-bold">{team.name}</div>
                                            <div className="text-xs text-slate-500 uppercase tracking-widest">Rank {index + 1}</div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center gap-2 bg-black/40 rounded-lg p-1">
                                            <button onClick={() => updateScore(team.id, -10)} className="p-2 hover:bg-white/10 rounded text-slate-400 hover:text-red-400"><Minus size={16}/></button>
                                            <button onClick={() => updateScore(team.id, -1)} className="p-2 hover:bg-white/10 rounded text-slate-400 hover:text-red-400 font-bold">-1</button>
                                            <div className="w-20 text-center font-mono text-3xl font-bold text-cyan-400">{team.score}</div>
                                            <button onClick={() => updateScore(team.id, 1)} className="p-2 hover:bg-white/10 rounded text-slate-400 hover:text-green-400 font-bold">+1</button>
                                            <button onClick={() => updateScore(team.id, 10)} className="p-2 hover:bg-white/10 rounded text-slate-400 hover:text-green-400"><Plus size={16}/></button>
                                        </div>
                                        <button onClick={() => removeTeam(team.id)} className="text-slate-600 hover:text-red-500 transition-colors">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Controls */}
                <div className="w-80 bg-slate-800 p-6 rounded-xl h-fit border border-slate-700">
                    <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs mb-4">Add Team</h3>
                    <div className="flex gap-2 mb-8">
                        <input 
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addTeam()}
                            placeholder="Team Name..."
                            className="flex-1 bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
                        />
                        <button onClick={addTeam} className="bg-cyan-600 hover:bg-cyan-500 text-white p-2 rounded">
                            <Plus size={20} />
                        </button>
                    </div>

                    <div className="bg-blue-900/20 p-4 rounded text-xs text-blue-200 border border-blue-500/30">
                        <strong>Host Note:</strong><br/>
                        Use this board to track points across multiple games. Scores are saved automatically to your browser storage.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
