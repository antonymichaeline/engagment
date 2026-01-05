import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, Brain } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const Telepathy: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState("Pick a color...");
    const [showHelp, setShowHelp] = useState(true);

    const guess = (choice: 'red' | 'blue') => {
        const cpu = Math.random() > 0.5 ? 'red' : 'blue';
        if(choice === cpu) {
            setScore(s => s + 1);
            setMessage("MATCH! The AI picked " + cpu.toUpperCase());
        } else {
            setScore(0);
            setMessage("FAIL. The AI picked " + cpu.toUpperCase());
        }
    };

    return (
        <div className="h-full bg-slate-900 flex flex-col items-center justify-center p-8">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="Telepathy Test" instructions="Try to pick the same color as the computer. See how high of a streak you can get!" />
            <button onClick={onBack} className="absolute top-6 left-6 text-white font-bold flex items-center"><ArrowLeft className="mr-2"/> BACK</button>
            
            <div className="text-4xl font-bold text-white mb-4">Streak: {score}</div>
            <div className="text-slate-400 mb-12">{message}</div>
            
            <div className="flex gap-8">
                <button onClick={() => guess('red')} className="w-40 h-40 bg-red-500 rounded-xl hover:scale-105 transition-transform shadow-lg"></button>
                <button onClick={() => guess('blue')} className="w-40 h-40 bg-blue-500 rounded-xl hover:scale-105 transition-transform shadow-lg"></button>
            </div>
        </div>
    );
};

export default Telepathy;