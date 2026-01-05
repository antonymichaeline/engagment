import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, RefreshCw } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const COL1 = ["I can't join", "I'm late", "I must leave", "Camera off", "Muted forever"];
const COL2 = ["because", "due to", "as a result of", "owing to", "caused by"];
const COL3 = ["my cat", "aliens", "solar flares", "the WiFi", "Mercury retrograde", "my neighbor", "a time loop", "my evil twin"];
const COL4 = ["eating my router.", "stealing my vibes.", "hacking the mainframe.", "demanding snacks.", "sleeping on my keyboard.", "causing a paradox."];

const ExcuseGenerator: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [excuse, setExcuse] = useState(["Push", "Button", "To", "Start"]);
    const [spinning, setSpinning] = useState(false);
    const [showHelp, setShowHelp] = useState(true);

    const spin = () => {
        if(spinning) return;
        setSpinning(true);
        let duration = 0;
        const interval = setInterval(() => {
            setExcuse([
                COL1[Math.floor(Math.random()*COL1.length)],
                COL2[Math.floor(Math.random()*COL2.length)],
                COL3[Math.floor(Math.random()*COL3.length)],
                COL4[Math.floor(Math.random()*COL4.length)],
            ]);
            duration += 100;
            if(duration > 2000) {
                clearInterval(interval);
                setSpinning(false);
            }
        }, 100);
    }

    return (
        <div className="h-full bg-indigo-900 flex flex-col items-center justify-center p-4">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Excuse Generator"
                instructions={`Need a funny reason to skip a meeting? \n\nClick 'GENERATE' to spin the slot machine and create a ridiculous corporate excuse.`}
            />
            <div className="absolute top-6 left-6 w-full flex justify-between pr-12">
                <button onClick={onBack} className="text-white/50 hover:text-white font-bold flex items-center"><ArrowLeft size={16} className="mr-2"/> BACK</button>
                <button onClick={() => setShowHelp(true)} className="text-white/50 hover:text-white"><HelpCircle /></button>
            </div>

            <div className="bg-indigo-950 p-8 rounded-3xl border-8 border-indigo-800 shadow-2xl max-w-4xl w-full">
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    {excuse.map((text, i) => (
                        <div key={i} className="flex-1 bg-white h-32 md:h-48 rounded-xl flex items-center justify-center p-4 text-center border-b-8 border-slate-200 overflow-hidden relative">
                            <div className={`text-xl md:text-2xl font-black text-indigo-900 uppercase leading-tight ${spinning ? 'blur-sm animate-pulse' : ''}`}>
                                {text}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none"></div>
                        </div>
                    ))}
                </div>
                
                <button onClick={spin} className="w-full py-6 bg-yellow-400 hover:bg-yellow-300 text-indigo-900 font-black text-2xl uppercase rounded-xl shadow-[0_5px_0_rgb(180,83,9)] active:shadow-none active:translate-y-1 transition-all flex items-center justify-center">
                    <RefreshCw size={32} className={`mr-4 ${spinning ? 'animate-spin' : ''}`} /> Generate Excuse
                </button>
            </div>
        </div>
    );
};

export default ExcuseGenerator;