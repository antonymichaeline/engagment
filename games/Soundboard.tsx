import React, { useRef, useState } from 'react';
import { ArrowLeft, Volume2, Music, HelpCircle } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const SOUNDS = [
    { label: "APPLAUSE", type: "noise", freq: 0, duration: 1.5, color: "bg-green-500" },
    { label: "WRONG", type: "sawtooth", freq: 150, duration: 0.4, color: "bg-red-500" },
    { label: "CORRECT", type: "sine", freq: 880, duration: 0.3, color: "bg-blue-500" },
    { label: "DRAMA", type: "triangle", freq: 100, duration: 2, color: "bg-purple-500" },
    { label: "AIRHORN", type: "square", freq: 400, duration: 0.6, color: "bg-yellow-500" },
    { label: "CRICKET", type: "sine", freq: 4000, duration: 0.1, color: "bg-slate-500" },
    { label: "SUCCESS", type: "sine", freq: 600, duration: 1, color: "bg-cyan-500" },
    { label: "FAIL", type: "sawtooth", freq: 60, duration: 1, color: "bg-orange-500" },
];

const Soundboard: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const audioCtxRef = useRef<AudioContext | null>(null);
    const [showHelp, setShowHelp] = useState(false);

    const playTone = (s: typeof SOUNDS[0]) => {
        if (!audioCtxRef.current) {
            audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = s.type as any;
        
        // Special logic for effects
        if (s.label === 'AIRHORN') {
            osc.frequency.setValueAtTime(400, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(800, ctx.currentTime + 0.1);
        } else if (s.label === 'SUCCESS') {
            osc.frequency.setValueAtTime(440, ctx.currentTime);
            osc.frequency.setValueAtTime(554, ctx.currentTime + 0.2);
            osc.frequency.setValueAtTime(659, ctx.currentTime + 0.4);
        } else if (s.label === 'APPLAUSE') {
             // White noise approx
             const bufferSize = ctx.sampleRate * 2; 
             const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
             const data = buffer.getChannelData(0);
             for (let i = 0; i < bufferSize; i++) {
                 data[i] = Math.random() * 2 - 1;
             }
             const noise = ctx.createBufferSource();
             noise.buffer = buffer;
             noise.connect(gain);
             gain.connect(ctx.destination);
             gain.gain.setValueAtTime(0.5, ctx.currentTime);
             gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);
             noise.start();
             return;
        } else {
            osc.frequency.setValueAtTime(s.freq, ctx.currentTime);
        }

        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + s.duration);
        osc.stop(ctx.currentTime + s.duration);
    };

    return (
        <div className="h-full bg-zinc-900 flex flex-col p-8">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Soundboard"
                instructions={`Use these sound effects to enhance your meetings.\n\nAPPLAUSE: For good ideas.\nWRONG/FAIL: For bad jokes.\nAIRHORN: For hype moments.\nCRICKET: For awkward silences.`}
            />
            <div className="flex justify-between items-center mb-12">
                <button onClick={onBack} className="text-zinc-500 hover:text-white flex items-center font-bold uppercase text-sm"><ArrowLeft size={16} className="mr-2"/> Exit Studio</button>
                <button onClick={() => setShowHelp(true)} className="text-zinc-500 hover:text-white"><HelpCircle /></button>
            </div>

            <h1 className="text-4xl font-black text-white mb-12 flex items-center"><Volume2 className="mr-4" size={40}/> FX BOARD</h1>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {SOUNDS.map((s, i) => (
                    <button
                        key={i}
                        onClick={() => playTone(s)}
                        className={`${s.color} aspect-square rounded-2xl shadow-lg active:scale-95 transition-transform flex flex-col items-center justify-center hover:brightness-110`}
                    >
                        <Music className="text-white/50 mb-4" size={32} />
                        <span className="font-black text-white text-xl tracking-wider">{s.label}</span>
                    </button>
                ))}
            </div>
            <p className="text-zinc-600 mt-12 text-center text-sm">Tap buttons to trigger generated audio signals.</p>
        </div>
    );
};

export default Soundboard;