import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, HelpCircle, Star } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const StarField: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showHelp, setShowHelp] = useState(true);

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        if(!ctx) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let stars: {x: number, y: number, z: number}[] = [];
        
        const addStar = (e: MouseEvent) => {
            stars.push({x: e.clientX, y: e.clientY, z: Math.random()});
        };
        window.addEventListener('mousedown', addStar);

        const animate = () => {
            ctx.fillStyle = '#000';
            ctx.fillRect(0,0,canvas.width, canvas.height);
            
            stars.forEach(s => {
                s.z += 0.001;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.z * 2, 0, Math.PI*2);
                ctx.fillStyle = `rgba(255, 255, 255, ${Math.random()})`;
                ctx.fill();
            });
            requestAnimationFrame(animate);
        };
        animate();
        return () => window.removeEventListener('mousedown', addStar);
    }, []);

    return (
        <div className="h-full bg-black relative">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="Galaxy Creator" instructions="Click anywhere to spawn a star. Stars will twinkle and drift slowly." />
            <button onClick={onBack} className="absolute top-6 left-6 text-white z-20 flex items-center"><ArrowLeft className="mr-2"/> EXIT</button>
            <canvas ref={canvasRef} className="absolute inset-0" />
        </div>
    );
};

export default StarField;