import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const GravityTyper: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showHelp, setShowHelp] = useState(true); // Auto-open help

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let letters: {char: string, x: number, y: number, vx: number, vy: number, size: number, color: string, resting: boolean}[] = [];
        const gravity = 0.5;

        const handleInput = (e: KeyboardEvent) => {
            if (e.key.length === 1) {
                letters.push({
                    char: e.key,
                    x: Math.random() * (canvas.width - 50) + 25,
                    y: -50,
                    vx: (Math.random() - 0.5) * 10,
                    vy: 5,
                    size: 60 + Math.random() * 40,
                    color: `hsl(${Math.random() * 360}, 70%, 60%)`,
                    resting: false
                });
            }
        };

        window.addEventListener('keydown', handleInput);

        const animate = () => {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            letters.forEach(l => {
                if(!l.resting) {
                    l.x += l.vx;
                    l.y += l.vy;
                    l.vy += gravity;

                    if(l.y + l.size > canvas.height) {
                        l.y = canvas.height - l.size;
                        l.vy *= -0.6;
                        l.vx *= 0.9;
                        if(Math.abs(l.vy) < 1) l.resting = true;
                    }
                    if(l.x < 0 || l.x > canvas.width - l.size) l.vx *= -1;
                }

                ctx.fillStyle = l.color;
                ctx.font = `bold ${l.size}px Inter`;
                ctx.fillText(l.char, l.x, l.y + l.size);
            });

            requestAnimationFrame(animate);
        };
        animate();

        return () => window.removeEventListener('keydown', handleInput);
    }, []);

    return (
        <div className="h-full bg-slate-900 relative overflow-hidden">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Gravity Typewriter"
                instructions={`1. Type: Just start typing on your keyboard.\n\n2. Watch: Letters will fall from the sky with physics, bouncing and piling up.\n\n3. Stress Relief: Smash those keys and fill the screen with chaos.`}
            />
            <div className="absolute top-6 left-6 z-10 flex gap-4">
                <button onClick={onBack} className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full font-bold text-sm uppercase tracking-widest flex items-center backdrop-blur-md">
                    <ArrowLeft size={16} className="mr-2"/> Exit
                </button>
                <button onClick={() => setShowHelp(true)} className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md"><HelpCircle /></button>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <h1 className="text-6xl font-black text-white uppercase tracking-widest">Type to Rain</h1>
            </div>
            <canvas ref={canvasRef} className="absolute inset-0" />
        </div>
    );
};

export default GravityTyper;