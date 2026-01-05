import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const BombTimer: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [timeLeft, setTimeLeft] = useState(60);
    const [isActive, setIsActive] = useState(false);
    const [initialTime, setInitialTime] = useState(60);
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        let interval: any = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft => timeLeft - 0.1);
            }, 100);
        } else if (timeLeft <= 0) {
            clearInterval(interval);
            setIsActive(false);
            setTimeLeft(0);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const setTime = (sec: number) => {
        setInitialTime(sec);
        setTimeLeft(sec);
        setIsActive(false);
    };

    return (
        <div className={`h-full flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-1000 ${timeLeft <= 0 ? 'bg-red-600' : 'bg-black'}`}>
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Bomb Timer"
                instructions={`Use this for 'Lightning Talks' or rapid-fire updates.\n\n1. Set Time: Choose 1, 3, or 5 minutes.\n2. Start: Click play. The background will turn red when time is up.\n3. Goal: The speaker must finish before the clock hits 0.00!`}
            />
             <div className="absolute top-6 left-6 z-10 flex gap-4">
                 <button onClick={onBack} className="text-white/50 hover:text-white flex items-center font-bold"><ArrowLeft size={16} className="mr-2"/> ABORT</button>
                 <button onClick={() => setShowHelp(true)} className="text-white/50 hover:text-white"><HelpCircle /></button>
             </div>
             
             <div className="font-mono text-[12rem] md:text-[20rem] font-bold leading-none tracking-tighter tabular-nums text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.5)]">
                 {(Math.max(0, timeLeft)).toFixed(1)}
             </div>
             
             <div className="flex gap-4 mt-12 mb-12">
                 <button onClick={() => setTime(60)} className="px-6 py-2 border border-white/20 text-white rounded hover:bg-white/10">1 MIN</button>
                 <button onClick={() => setTime(180)} className="px-6 py-2 border border-white/20 text-white rounded hover:bg-white/10">3 MIN</button>
                 <button onClick={() => setTime(300)} className="px-6 py-2 border border-white/20 text-white rounded hover:bg-white/10">5 MIN</button>
             </div>

             <div className="flex gap-8">
                 <button onClick={() => setIsActive(!isActive)} className="w-24 h-24 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
                     {isActive ? <Pause size={32}/> : <Play size={32} className="ml-1"/>}
                 </button>
                 <button onClick={() => setTime(initialTime)} className="w-24 h-24 rounded-full bg-zinc-800 text-white flex items-center justify-center hover:scale-110 transition-transform">
                     <RotateCcw size={32}/>
                 </button>
             </div>
        </div>
    );
};

export default BombTimer;