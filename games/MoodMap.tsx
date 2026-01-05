import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, HelpCircle, RefreshCw } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const MoodMap: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showHelp, setShowHelp] = useState(true);

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }, []);

    const addDot = (e: React.MouseEvent) => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        if(!ctx) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.fill();
    };

    const clear = () => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
    };

    return (
        <div className="h-full bg-slate-900 flex flex-col relative">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Mood Heatmap"
                instructions={`1. Ask: "How is everyone feeling today?"\n2. Click: Everyone points to where they are on the gradient.\n   Green = Great/Chill\n   Red = Stressed/Angry\n   Blue = Sad/Tired\n   Yellow = Energetic\n(Note: In this single-user version, you simulate the clicks.)`}
            />
            <div className="absolute top-4 left-4 z-10 flex gap-4">
                <button onClick={onBack} className="bg-black/50 text-white px-4 py-2 rounded-full font-bold text-sm flex items-center"><ArrowLeft size={16} className="mr-2"/> EXIT</button>
                <button onClick={() => setShowHelp(true)} className="bg-black/50 text-white p-2 rounded-full"><HelpCircle /></button>
            </div>
            
            <div className="flex-1 relative cursor-crosshair" onClick={addDot}>
                <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-yellow-500 to-red-500 opacity-50"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-transparent opacity-50 mix-blend-overlay"></div>
                
                {/* Labels */}
                <div className="absolute top-10 left-10 text-white font-black text-2xl drop-shadow-md">ENERGETIC / HAPPY</div>
                <div className="absolute bottom-10 right-10 text-white font-black text-2xl drop-shadow-md">STRESSED / ANGRY</div>
                <div className="absolute bottom-10 left-10 text-white font-black text-2xl drop-shadow-md">TIRED / SAD</div>
                <div className="absolute top-10 right-10 text-white font-black text-2xl drop-shadow-md">BUSY / HYPER</div>

                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            </div>
            
            <button onClick={clear} className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-black px-6 py-2 rounded-full font-bold shadow-xl flex items-center">
                <RefreshCw size={16} className="mr-2"/> Clear Board
            </button>
        </div>
    );
};

export default MoodMap;