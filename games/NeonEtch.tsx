import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, HelpCircle, Trash2, Palette } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const NeonEtch: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showHelp, setShowHelp] = useState(true);
    const [colorHue, setColorHue] = useState(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        let isDrawing = false;
        let hue = colorHue;

        const draw = (e: MouseEvent | TouchEvent) => {
            if (!isDrawing) return;
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            const clientX = ('touches' in e) ? e.touches[0].clientX : (e as MouseEvent).clientX;
            const clientY = ('touches' in e) ? e.touches[0].clientY : (e as MouseEvent).clientY;
            
            const mx = clientX;
            const my = clientY;
            const dx = mx - cx;
            const dy = my - cy;

            // Movement delta approximation
            const prevX = mx - (('movementX' in e) ? (e as MouseEvent).movementX : 0);
            const prevY = my - (('movementY' in e) ? (e as MouseEvent).movementY : 0);
            const prevDx = prevX - cx;
            const prevDy = prevY - cy;

            ctx.lineWidth = 2;
            ctx.shadowBlur = 10;
            ctx.shadowColor = `hsl(${hue}, 100%, 50%)`;
            ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
            hue = (hue + 1) % 360;

            const sym = 8;
            const angle = (Math.PI * 2) / sym;

            ctx.save();
            ctx.translate(cx, cy);

            for (let i = 0; i < sym; i++) {
                ctx.rotate(angle);
                ctx.beginPath();
                ctx.moveTo(prevDx, prevDy);
                ctx.lineTo(dx, dy);
                ctx.stroke();
                
                // Mirror
                ctx.beginPath();
                ctx.moveTo(prevDx, -prevDy);
                ctx.lineTo(dx, -dy);
                ctx.stroke();
            }
            ctx.restore();
        };

        canvas.addEventListener('mousedown', () => isDrawing = true);
        canvas.addEventListener('mouseup', () => isDrawing = false);
        canvas.addEventListener('mousemove', draw);
        
        // Auto fade effect loop
        const loop = setInterval(() => {
             ctx.globalCompositeOperation = 'source-over';
             ctx.fillStyle = 'rgba(0,0,0,0.02)';
             ctx.fillRect(0,0,canvas.width, canvas.height);
             ctx.globalCompositeOperation = 'lighter';
        }, 50);

        return () => clearInterval(loop);
    }, []);

    const clear = () => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if(ctx && canvas) {
            ctx.fillStyle = 'black';
            ctx.fillRect(0,0,canvas.width, canvas.height);
        }
    }

    return (
        <div className="h-full bg-black relative overflow-hidden cursor-crosshair">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Neon Etch"
                instructions={`Create instant digital art.\n\n1. Move: Click and drag anywhere. The lines are mirrored 8 times to create perfect symmetry.\n2. Relax: The art glows and slowly fades into the background, allowing for endless creation.`}
            />
            <div className="absolute top-6 left-6 z-10 flex gap-4">
                <button onClick={onBack} className="bg-black/50 text-white px-4 py-2 rounded-full font-bold text-sm uppercase flex items-center border border-white/20"><ArrowLeft size={16} className="mr-2"/> Exit</button>
                <button onClick={() => setShowHelp(true)} className="bg-black/50 text-white p-2 rounded-full border border-white/20"><HelpCircle /></button>
            </div>
            
            <div className="absolute top-6 right-6 z-10">
                <button onClick={clear} className="bg-red-500/20 hover:bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm uppercase flex items-center border border-red-500/50 backdrop-blur">
                    <Trash2 size={16} className="mr-2"/> Clear
                </button>
            </div>

            <canvas ref={canvasRef} className="absolute inset-0" />
        </div>
    );
};

export default NeonEtch;