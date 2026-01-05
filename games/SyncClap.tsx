import React, { useState, useEffect } from 'react';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const SyncClap: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [scale, setScale] = useState(0);
    const [showHelp, setShowHelp] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setScale(1);
            setTimeout(() => setScale(0), 100);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-full bg-slate-900 flex flex-col items-center justify-center relative overflow-hidden">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="Sync Clap" instructions="Wait for the circle to hit the center. Everyone CLAP exactly when the screen flashes white." />
            <button onClick={onBack} className="absolute top-6 left-6 text-white font-bold z-20 flex items-center"><ArrowLeft className="mr-2"/> EXIT</button>
            
            <div className={`absolute inset-0 bg-white transition-opacity duration-100 ${scale === 1 ? 'opacity-100' : 'opacity-0'}`}></div>
            
            <div className="w-96 h-96 border-4 border-slate-700 rounded-full flex items-center justify-center relative z-10">
                <div className="w-80 h-80 border-4 border-slate-600 rounded-full absolute animate-[ping_2s_linear_infinite]" />
                <div className="w-4 h-4 bg-red-500 rounded-full" />
            </div>
            
            <div className="absolute bottom-10 text-slate-500 font-mono">BPM: 30</div>
        </div>
    );
};

export default SyncClap;