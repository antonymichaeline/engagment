import React, { useState, useRef } from 'react';
import { ArrowLeft, HelpCircle, CloudRain, Zap, Wind } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const RainMaker: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [volRain, setVolRain] = useState(0);
    const [volThunder, setVolThunder] = useState(0);
    const [showHelp, setShowHelp] = useState(true);
    
    // Placeholder audio context logic (simplified for visual representation as full synthesis is complex)
    // In a real app, this would connect to noise buffers.
    
    return (
        <div className="h-full bg-slate-800 flex flex-col items-center justify-center p-8">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="Rainmaker" instructions="Drag the sliders to mix your perfect background ambiance. (Note: Audio requires assets, this is a UI demo)" />
            <button onClick={onBack} className="absolute top-6 left-6 text-white font-bold flex items-center"><ArrowLeft className="mr-2"/> BACK</button>
            
            <h1 className="text-3xl text-white font-bold mb-12">Ambience Mixer</h1>
            
            <div className="space-y-8 w-full max-w-md">
                <div className="flex items-center gap-4">
                    <CloudRain className="text-blue-400" size={32} />
                    <input type="range" className="flex-1 accent-blue-500" value={volRain} onChange={e => setVolRain(parseInt(e.target.value))} />
                </div>
                <div className="flex items-center gap-4">
                    <Zap className="text-yellow-400" size={32} />
                    <input type="range" className="flex-1 accent-yellow-500" value={volThunder} onChange={e => setVolThunder(parseInt(e.target.value))} />
                </div>
            </div>
        </div>
    );
};

export default RainMaker;