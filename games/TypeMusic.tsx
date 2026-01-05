import React, { useEffect, useState } from 'react';
import { ArrowLeft, HelpCircle, Music } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const TypeMusic: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [text, setText] = useState("");
    const [showHelp, setShowHelp] = useState(true);
    const audioCtx = React.useRef<AudioContext | null>(null);

    const playNote = (char: string) => {
        if (!audioCtx.current) audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        const ctx = audioCtx.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        const code = char.charCodeAt(0);
        // Map ASCII to Freq roughly
        const freq = 200 + (code * 2); 
        
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        const char = val.slice(-1);
        if(val.length > text.length) playNote(char);
        setText(val);
    };

    return (
        <div className="h-full bg-violet-950 flex flex-col items-center justify-center p-8">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="Typing Orchestra" instructions="Type anything. Every letter triggers a different musical note. Compose a symphony with sentences." />
            <button onClick={onBack} className="absolute top-6 left-6 text-violet-300 hover:text-white font-bold flex items-center"><ArrowLeft className="mr-2"/> EXIT</button>
            <button onClick={() => setShowHelp(true)} className="absolute top-6 right-6 text-violet-300 hover:text-white"><HelpCircle /></button>

            <div className="w-full max-w-3xl">
                <h1 className="text-4xl font-bold text-violet-200 mb-8 flex items-center"><Music className="mr-4"/> Type to Play</h1>
                <textarea 
                    value={text}
                    onChange={handleChange}
                    className="w-full h-64 bg-violet-900/50 border border-violet-500 rounded-xl p-6 text-2xl text-white focus:outline-none focus:ring-4 focus:ring-violet-400 placeholder-violet-400"
                    placeholder="Start typing..."
                    autoFocus
                />
            </div>
        </div>
    );
};

export default TypeMusic;