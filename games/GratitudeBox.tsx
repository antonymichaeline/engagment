import React, { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Send, HelpCircle, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import HelpModal from '../components/HelpModal';

const GratitudeBox: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [targetName, setTargetName] = useState("");
    const [status, setStatus] = useState<'setup' | 'countdown' | 'boom'>('setup');
    const [timer, setTimer] = useState(3);
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        if(status === 'countdown' && timer > 0) {
            const t = setTimeout(() => setTimer(prev => prev - 1), 1000);
            return () => clearTimeout(t);
        } else if (status === 'countdown' && timer === 0) {
            triggerBoom();
        }
    }, [status, timer]);

    const startCountdown = () => {
        if(!targetName.trim()) return alert("Enter a name first!");
        setTimer(5);
        setStatus('countdown');
    }

    const triggerBoom = () => {
        setStatus('boom');
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#f472b6', '#fb7185']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#f472b6', '#fb7185']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }

    const reset = () => {
        setTargetName("");
        setStatus('setup');
    }

    return (
        <div className="h-full bg-rose-950 flex flex-col items-center relative overflow-hidden font-sans">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="The Gratitude Bomb"
                instructions={`1. Pick a Target: Enter the name of a team member who deserves some love.\n\n2. Type (Don't Send!): Ask everyone to type ONE nice thing about that person in the Zoom/Teams chat, but WAIT to press Enter.\n\n3. Countdown: Click 'Start Countdown'. When the screen hits 'SEND IT!', everyone presses Enter simultaneously, creating a waterfall of positivity.`}
            />
            
            {/* Header */}
            <div className="w-full p-6 flex justify-between items-center z-20">
                <button onClick={onBack} className="text-rose-200/50 hover:text-white flex items-center font-bold text-sm uppercase tracking-widest">
                    <ArrowLeft size={16} className="mr-2"/> Back
                </button>
                <button onClick={() => setShowHelp(true)} className="text-rose-200/50 hover:text-white"><HelpCircle /></button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl p-8 z-10">
                
                {status === 'setup' && (
                    <div className="w-full bg-white rounded-2xl p-8 shadow-2xl text-center">
                        <div className="bg-rose-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
                            <Heart size={40} fill="currentColor" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">The Gratitude Bomb</h2>
                        <p className="text-slate-500 mb-8 text-sm">Prepare to flood the chat with kindness.</p>
                        
                        <div className="text-left mb-6">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Who are we appreciating?</label>
                            <div className="flex items-center border-2 border-slate-200 rounded-xl px-4 py-2 focus-within:border-rose-500 transition-colors">
                                <User className="text-slate-400 mr-3" />
                                <input 
                                    value={targetName}
                                    onChange={(e) => setTargetName(e.target.value)}
                                    placeholder="Enter Name..."
                                    className="flex-1 text-xl font-bold text-slate-800 focus:outline-none placeholder-slate-300"
                                />
                            </div>
                        </div>

                        <button onClick={startCountdown} className="w-full py-4 bg-rose-500 hover:bg-rose-400 text-white font-bold rounded-xl text-lg shadow-lg shadow-rose-500/30 transition-transform active:scale-95">
                            Arm the Bomb
                        </button>
                    </div>
                )}

                {status === 'countdown' && (
                    <div className="text-center">
                        <div className="text-rose-200 uppercase tracking-[0.5em] font-bold mb-4 animate-pulse">Wait for it...</div>
                        <div className="text-[12rem] font-black text-white leading-none drop-shadow-[0_0_30px_rgba(244,63,94,0.5)] tabular-nums">
                            {timer}
                        </div>
                        <div className="mt-8 text-rose-300 font-bold text-xl">Hands hovering over 'Enter'...</div>
                    </div>
                )}

                {status === 'boom' && (
                    <div className="text-center">
                        <div className="text-[6rem] md:text-[8rem] font-black text-white leading-none drop-shadow-[0_0_50px_rgba(255,255,255,0.8)] animate-bounce mb-8">
                            SEND IT!
                        </div>
                        <div className="text-2xl text-rose-200 font-bold mb-12">
                            💣 ❤️ 💣 ❤️ 💣
                        </div>
                        <button onClick={reset} className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full backdrop-blur-md">
                            Reset
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default GratitudeBox;