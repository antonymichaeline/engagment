import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, HelpCircle, Play } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const DecisionBall: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [options, setOptions] = useState(["Pizza", "Tacos", "Sushi", "Salad"]);
    const [showHelp, setShowHelp] = useState(true);
    const [ball, setBall] = useState<{x: number, y: number, vx: number, vy: number} | null>(null);

    const updateOption = (idx: number, val: string) => {
        const newOpts = [...options];
        newOpts[idx] = val;
        setOptions(newOpts);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        if(!ctx) return;

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const pegs: {x: number, y: number}[] = [];
        const rows = 8;
        for(let r=0; r<rows; r++) {
            for(let c=0; c<=r+2; c++) {
                pegs.push({
                    x: canvas.width/2 + (c - (r+2)/2) * 60,
                    y: 100 + r * 50
                });
            }
        }

        let animationFrame: number;

        const animate = () => {
            ctx.clearRect(0,0,canvas.width, canvas.height);
            
            // Draw Pegs
            ctx.fillStyle = 'white';
            pegs.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4, 0, Math.PI*2);
                ctx.fill();
            });

            // Draw Bins
            const binWidth = canvas.width / options.length;
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 2;
            options.forEach((opt, i) => {
                const x = i * binWidth;
                ctx.beginPath();
                ctx.moveTo(x, canvas.height - 50);
                ctx.lineTo(x, canvas.height);
                ctx.stroke();
                ctx.fillStyle = '#94a3b8';
                ctx.font = 'bold 16px Inter';
                ctx.textAlign = 'center';
                ctx.fillText(opt, x + binWidth/2, canvas.height - 20);
            });

            // Physics
            if(ball) {
                ball.vy += 0.2; // Gravity
                ball.x += ball.vx;
                ball.y += ball.vy;

                // Peg Collision
                pegs.forEach(p => {
                    const dx = ball.x - p.x;
                    const dy = ball.y - p.y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    if(dist < 14) { // Ball 10 + Peg 4
                        ball.vy *= -0.5;
                        ball.vx += (Math.random() - 0.5) * 4;
                        ball.y = p.y - 15; // Push out
                    }
                });

                // Floor
                if(ball.y > canvas.height - 10) {
                    ball.y = canvas.height - 10;
                    ball.vy = 0;
                    ball.vx = 0;
                }

                // Walls
                if(ball.x < 0 || ball.x > canvas.width) ball.vx *= -1;

                ctx.fillStyle = '#fbbf24';
                ctx.beginPath();
                ctx.arc(ball.x, ball.y, 10, 0, Math.PI*2);
                ctx.fill();
            }

            animationFrame = requestAnimationFrame(animate);
        };
        animate();
        return () => cancelAnimationFrame(animationFrame);
    }, [ball, options]);

    const dropBall = () => {
        setBall({
            x: canvasRef.current!.width/2 + (Math.random()-0.5)*10,
            y: 20,
            vx: 0,
            vy: 0
        });
    };

    return (
        <div className="h-full bg-slate-900 flex flex-col relative">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Decision Ball"
                instructions={`1. Setup: Enter up to 4 options at the bottom (e.g. Lunch spots).\n2. Drop: Click 'DROP BALL'.\n3. Fate: Watch physics decide your destiny.`}
            />
            <div className="p-4 flex justify-between items-center bg-slate-800 border-b border-slate-700">
                <button onClick={onBack} className="text-white font-bold flex items-center"><ArrowLeft className="mr-2"/> BACK</button>
                <h1 className="text-white font-black uppercase tracking-widest">PLINKO DECIDER</h1>
                <button onClick={() => setShowHelp(true)} className="text-white"><HelpCircle /></button>
            </div>

            <div className="flex-1 relative">
                <canvas ref={canvasRef} className="w-full h-full" />
                <button onClick={dropBall} className="absolute top-4 left-1/2 -translate-x-1/2 bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-3 rounded-full font-bold shadow-lg flex items-center">
                    <Play className="mr-2" fill="currentColor"/> DROP BALL
                </button>
            </div>

            <div className="h-20 bg-slate-800 flex gap-2 p-2">
                {options.map((opt, i) => (
                    <input 
                        key={i} 
                        value={opt} 
                        onChange={(e) => updateOption(i, e.target.value)}
                        className="flex-1 bg-slate-700 text-white text-center rounded border border-slate-600 focus:border-yellow-500 outline-none font-bold"
                    />
                ))}
            </div>
        </div>
    );
};

export default DecisionBall;