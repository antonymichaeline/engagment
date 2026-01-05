import React, { useRef, useEffect, useState } from 'react';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const ZenGarden: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particles: {x: number, y: number, vx: number, vy: number, size: number, color: string}[] = [];
        const colors = ['#a5b4fc', '#818cf8', '#6366f1', '#c084fc'];

        const createParticle = (x: number, y: number) => {
            particles.push({
                x, y,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 5 + 1,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        };

        const handleMove = (e: MouseEvent) => {
            for(let i=0; i<5; i++) createParticle(e.clientX, e.clientY);
        }

        window.addEventListener('mousemove', handleMove);

        const animate = () => {
            ctx.fillStyle = 'rgba(0,0,0,0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                p.size *= 0.95;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();

                if(p.size < 0.1) particles.splice(i, 1);
            });

            requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMove);
        }
    }, []);

    return (
        <div className="h-full bg-black relative">
             <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Zen Garden"
                instructions={`This is a relaxation tool. Simply move your mouse across the screen to generate soothing particles. Use this during breaks or while waiting for a meeting to start.`}
            />
            <canvas ref={canvasRef} className="absolute inset-0 z-0" />
            <div className="absolute top-6 left-6 z-10 flex gap-4">
                <button onClick={onBack} className="text-white/50 hover:text-white flex items-center font-bold text-sm uppercase tracking-widest"><ArrowLeft size={16} className="mr-2"/> Close Zen Mode</button>
                <button onClick={() => setShowHelp(true)} className="text-white/50 hover:text-white"><HelpCircle /></button>
            </div>
            <div className="absolute bottom-12 w-full text-center pointer-events-none text-white/20 font-serif italic">
                Move your cursor to cultivate the garden...
            </div>
        </div>
    );
};

export default ZenGarden;