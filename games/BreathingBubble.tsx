import React, { useState, useEffect } from 'react';
import { ArrowLeft, Wind, HelpCircle } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const BreathingBubble: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
    const [scale, setScale] = useState(1);
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        const breathe = () => {
            // Inhale (4s)
            setPhase('Inhale');
            setScale(1.5);
            
            setTimeout(() => {
                // Hold (4s)
                setPhase('Hold');
                
                setTimeout(() => {
                    // Exhale (4s)
                    setPhase('Exhale');
                    setScale(1);
                }, 4000);
            }, 4000);
        };

        breathe();
        const interval = setInterval(breathe, 12000); // 4+4+4 = 12s cycle
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-full bg-teal-950 flex flex-col items-center justify-center relative overflow-hidden font-sans">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Group Breath"
                instructions={`1. Sync: Ask everyone to sit comfortably.\n\n2. Follow: Simply follow the circle on the screen.\n\n3. Breathe: Inhale through the nose as it expands, hold, then exhale through the mouth as it shrinks.\n\nThis creates a moment of collective calm.`}
            />
            
            {/* Header */}
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20">
                <button onClick={onBack} className="text-teal-200/50 hover:text-white flex items-center font-bold text-sm uppercase tracking-widest">
                    <ArrowLeft size={16} className="mr-2"/> Back
                </button>
                <button onClick={() => setShowHelp(true)} className="text-teal-200/50 hover:text-white"><HelpCircle /></button>
            </div>

            {/* Bubble */}
            <div 
                className="relative flex items-center justify-center transition-all duration-[4000ms] ease-in-out"
                style={{ transform: `scale(${scale})` }}
            >
                <div className="w-64 h-64 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full blur-xl opacity-30 absolute animate-pulse"></div>
                <div className="w-64 h-64 border-4 border-teal-200/30 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(45,212,191,0.3)] backdrop-blur-sm z-10 bg-teal-900/20">
                    <div className="text-2xl font-light text-white tracking-[0.2em] uppercase">
                        {phase}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-12 text-teal-200/30 text-sm font-['Rajdhani'] tracking-widest uppercase animate-pulse">
                Syncing Collective Calm...
            </div>
        </div>
    );
};

export default BreathingBubble;