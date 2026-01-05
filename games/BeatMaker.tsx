import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Play, Square, HelpCircle, Volume2 } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const BeatMaker: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [grid, setGrid] = useState<boolean[][]>(Array(4).fill(null).map(() => Array(16).fill(false)));
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [tempo, setTempo] = useState(120);
    const [showHelp, setShowHelp] = useState(true);
    
    const audioCtx = useRef<AudioContext | null>(null);

    const toggleCell = (row: number, col: number) => {
        const newGrid = [...grid];
        newGrid[row][col] = !newGrid[row][col];
        setGrid(newGrid);
    };

    const playSound = (row: number) => {
        if(!audioCtx.current) audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        const ctx = audioCtx.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        // Frequencies for Kick, Snare, HiHat, Bass
        const freqs = [150, 400, 800, 100]; 
        const types: OscillatorType[] = ['square', 'triangle', 'sawtooth', 'sine'];

        osc.type = types[row];
        osc.frequency.setValueAtTime(freqs[row], ctx.currentTime);
        
        // Envelope
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
    };

    useEffect(() => {
        let interval: any;
        if(isPlaying) {
            interval = setInterval(() => {
                setCurrentStep(s => {
                    const next = (s + 1) % 16;
                    // Check triggers for current step
                    grid.forEach((row, i) => {
                        if(row[next]) playSound(i);
                    });
                    return next;
                });
            }, (60000 / tempo) / 4);
        }
        return () => clearInterval(interval);
    }, [isPlaying, tempo, grid]);

    return (
        <div className="h-full bg-slate-900 flex flex-col p-4">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="The Sequencer Grid"
                instructions={`1. Build: Click the squares to activate notes. Top row is High Pitch, Bottom is Low Bass.\n2. Loop: Click Play to hear your creation.\n3. Collaborate: Ask the team "Should we add more bass on beat 4?"`}
            />
            <div className="flex justify-between items-center mb-6">
                <button onClick={onBack} className="text-slate-400 hover:text-white font-bold flex items-center text-sm"><ArrowLeft size={16} className="mr-2"/> EXIT STUDIO</button>
                <div className="flex gap-4 items-center">
                    <input type="range" min="60" max="200" value={tempo} onChange={(e) => setTempo(parseInt(e.target.value))} className="w-32 accent-cyan-500" />
                    <span className="text-xs text-cyan-500 font-mono w-16">{tempo} BPM</span>
                    <button onClick={() => setShowHelp(true)} className="text-slate-400 hover:text-white"><HelpCircle /></button>
                </div>
            </div>

            <div className="flex-1 flex items-center justify-center bg-black rounded-xl border border-slate-800 p-4 shadow-2xl relative overflow-hidden">
                <div className="grid grid-rows-4 gap-2 w-full max-w-4xl h-full max-h-[400px]">
                    {grid.map((row, r) => (
                        <div key={r} className="grid grid-cols-16 gap-1 md:gap-2">
                            {row.map((active, c) => (
                                <div 
                                    key={c} 
                                    onClick={() => toggleCell(r, c)}
                                    className={`
                                        rounded-sm cursor-pointer transition-all duration-75 border border-white/5
                                        ${active ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-slate-800 hover:bg-slate-700'}
                                        ${currentStep === c ? 'brightness-150 border-white/50' : ''}
                                    `}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-6 flex justify-center">
                <button onClick={() => setIsPlaying(!isPlaying)} className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 ${isPlaying ? 'bg-red-500 text-white' : 'bg-cyan-500 text-black'}`}>
                    {isPlaying ? <Square fill="currentColor" /> : <Play fill="currentColor" className="ml-1"/>}
                </button>
            </div>
        </div>
    );
};

export default BeatMaker;