import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Users, UserPlus, Music, Play, Copy, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpModal from '../components/HelpModal';

const AVATARS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦟', '🦗', '🕷️', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈', '🐊', '🐅', '🐆', '🦓', '🦍', '🦧', '🦣', '🐘', '🦛', '🦏', '🐪', '🐫', '🦒', '🦘', '🦬', '🐃', '🐂', '🐄', '🐎', '🐖', 'RAM', '🐑', '🦙', '🐐', '🦌', '🐕', '🐩', '🦮', '🐕‍🦺', '🐈', '🐈‍⬛', '🐓', '🦃', '🦚', '🦜', '🦢', '🦩', '🕊️', '🐇', '🦝', '🦨', '🦡', '🦫', '🦦', '🦥', '🐁', '🐀', '🐿️', '🦔', '🐾', '🐉', '🐲', '🌵', '🎄', '🌲', '🌳', '🌴', '🪵', '🌱', '🌿', '☘️', '🍀', '🎍', '🪴', '🎋', '🍃', '🍂', '🍁', '🍄', '🐚', '🪨', '🌾', '💐', '🌷', '🌹', '🥀', '🌺', '🌸', '🌼', '🌻', '🌞', '🌝', '🌛', '🌜', '🌚', '🌕', '🌖', '🌗', '🌘', '🌑', '🌒', '🌓', '🌔', '🌙', '🌎', '🌍', '🌏', '🪐', '💫', '⭐️', '🌟', '✨', '⚡️', '☄️', '💥', '🔥', '🌪️', '🌈', '☀️', '☁️', '⛅️', '⛈️', 'zz'];

const LobbySimulator: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [players, setPlayers] = useState<{name: string, avatar: string}[]>([]);
    const [newName, setNewName] = useState("");
    const [gamePin] = useState(Math.floor(Math.random() * 900000) + 100000);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    
    // Audio synthesis for that "Lobby Music" vibe
    const audioCtxRef = useRef<AudioContext | null>(null);
    const intervalRef = useRef<any>(null);
    const noteIndexRef = useRef(0);

    const toggleMusic = () => {
        if (isPlaying) {
            if(intervalRef.current) clearInterval(intervalRef.current);
            setIsPlaying(false);
        } else {
            setIsPlaying(true);
            if (!audioCtxRef.current) {
                audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            }
            playGroove();
        }
    };

    const playGroove = () => {
        const ctx = audioCtxRef.current;
        if(!ctx) return;
        
        const bassLine = [110, 110, 130, 146, 110, 110, 98, 87]; // Simple bass loop frequencies
        const tempo = 400;

        intervalRef.current = setInterval(() => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.type = 'square';
            osc.frequency.setValueAtTime(bassLine[noteIndexRef.current % bassLine.length], ctx.currentTime);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.start();
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
            osc.stop(ctx.currentTime + 0.3);

            noteIndexRef.current++;
        }, tempo);
    };

    useEffect(() => {
        return () => {
            if(intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    const addPlayer = () => {
        if(!newName.trim()) return;
        const names = newName.split(/[\n,]+/).map(n => n.trim()).filter(n => n.length > 0);
        const newEntries = names.map(n => ({
            name: n,
            avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)]
        }));
        setPlayers([...players, ...newEntries]);
        setNewName("");
    };

    const addBot = () => {
        const names = ["Alex", "Jordan", "Taylor", "Casey", "Riley", "Jamie", "Morgan", "Drew", "Skyler", "Quinn"];
        const name = names[Math.floor(Math.random() * names.length)] + " " + Math.floor(Math.random()*100);
        const avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
        setPlayers([...players, { name, avatar }]);
    };

    return (
        <div className="h-full bg-indigo-900 flex flex-col relative overflow-hidden font-sans">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Lobby Simulator"
                instructions={`Use this to build hype while people are joining the Zoom/Teams call.\n\n1. Share your screen.\n2. Turn on the Music.\n3. As people join the call, type or paste their names into the box.\n4. Their avatars will pop up on screen.\n\nNote: This is a simulated lobby for the host screen only.`}
            />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
            
            {/* Top Bar */}
            <div className="p-6 flex justify-between items-center z-10 bg-black/20 backdrop-blur-sm">
                <button onClick={onBack} className="text-white/70 hover:text-white flex items-center font-bold text-sm"><ArrowLeft size={16} className="mr-2"/> EXIT LOBBY</button>
                <div className="flex gap-4">
                     <button onClick={() => setShowHelp(true)} className="text-white/50 hover:text-white"><HelpCircle /></button>
                     <button onClick={toggleMusic} className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all ${isPlaying ? 'bg-green-500 text-black' : 'bg-white/10 text-white'}`}>
                        <Music size={18} className={isPlaying ? "animate-pulse" : ""} /> {isPlaying ? 'Music ON' : 'Music OFF'}
                     </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center p-8 z-10">
                
                {/* PIN Display */}
                <div className="bg-white text-indigo-900 px-12 py-6 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] text-center mb-12 transform hover:scale-105 transition-transform duration-300">
                    <div className="text-sm font-bold uppercase tracking-widest text-indigo-400 mb-1">Game PIN</div>
                    <div className="text-6xl md:text-8xl font-black tracking-tighter tabular-nums flex items-center gap-4">
                        {gamePin}
                    </div>
                </div>

                {/* Player Grid */}
                <div className="w-full max-w-6xl flex-1 overflow-y-auto mb-8">
                    <div className="flex flex-wrap justify-center gap-4 content-start">
                        <AnimatePresence>
                            {players.map((p, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ scale: 0, rotate: -20 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg flex items-center gap-3 text-xl animate-in fade-in zoom-in duration-300 border-b-4 border-indigo-800"
                                >
                                    <span className="text-2xl">{p.avatar}</span>
                                    {p.name}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {players.length === 0 && (
                            <div className="text-indigo-400 font-bold text-xl animate-pulse mt-12">
                                Waiting for players to join...
                            </div>
                        )}
                    </div>
                </div>

                {/* Controls */}
                <div className="w-full max-w-3xl bg-indigo-950/80 p-6 rounded-2xl backdrop-blur-md border border-indigo-500/30">
                    <div className="flex flex-col md:flex-row gap-4">
                         <input 
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
                            placeholder="Type name (or paste list)..."
                            className="flex-1 bg-indigo-900 border border-indigo-700 text-white px-6 py-4 rounded-xl text-lg focus:outline-none focus:border-indigo-400 placeholder-indigo-500"
                        />
                        <button onClick={addPlayer} className="bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest shadow-lg transition-transform active:scale-95">
                            Add Player
                        </button>
                        <button onClick={addBot} className="bg-indigo-800 hover:bg-indigo-700 text-indigo-300 px-6 py-4 rounded-xl font-bold uppercase tracking-widest transition-transform active:scale-95">
                            + Bot
                        </button>
                    </div>
                    <div className="mt-4 text-center text-indigo-400 text-xs uppercase tracking-widest">
                        Total Players: {players.length}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LobbySimulator;