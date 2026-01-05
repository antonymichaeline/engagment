import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, HelpCircle, Eraser, Droplets, Mountain, Box } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const PixelSand: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [mode, setMode] = useState(1); // 1=Sand, 2=Water, 3=Stone
    const [showHelp, setShowHelp] = useState(true);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const scale = 4;
        const cols = Math.ceil(canvas.width / scale);
        const rows = Math.ceil(canvas.height / scale);
        let grid = new Int8Array(cols * rows).fill(0);
        let isDrawing = false;

        const draw = (e: MouseEvent | TouchEvent) => {
            if (!isDrawing) return;
            const x = Math.floor((('touches' in e) ? e.touches[0].clientX : (e as MouseEvent).clientX) / scale);
            const y = Math.floor((('touches' in e) ? e.touches[0].clientY : (e as MouseEvent).clientY) / scale);
            
            for(let i=0; i<3; i++) {
                for(let j=0; j<3; j++) {
                    if (x+i < cols && y+j < rows) grid[(x+i) + (y+j)*cols] = mode;
                }
            }
        };

        canvas.addEventListener('mousedown', () => isDrawing = true);
        canvas.addEventListener('mouseup', () => isDrawing = false);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('touchstart', () => isDrawing = true);
        canvas.addEventListener('touchend', () => isDrawing = false);
        canvas.addEventListener('touchmove', draw);

        const animate = () => {
            const nextGrid = new Int8Array(grid);
            
            for (let y = rows - 2; y >= 0; y--) {
                for (let x = 0; x < cols; x++) {
                    let idx = x + y * cols;
                    let type = grid[idx];
                    if (type === 0 || type === 3) continue;

                    let below = idx + cols;
                    let belowL = below - 1;
                    let belowR = below + 1;
                    let dir = Math.random() > 0.5 ? 1 : -1;

                    if (type === 1) { // Sand
                        if (grid[below] === 0 || grid[below] === 2) {
                            nextGrid[below] = 1; nextGrid[idx] = grid[below];
                        } else if (x > 0 && (grid[belowL] === 0 || grid[belowL] === 2)) {
                            nextGrid[belowL] = 1; nextGrid[idx] = grid[belowL];
                        } else if (x < cols - 1 && (grid[belowR] === 0 || grid[belowR] === 2)) {
                            nextGrid[belowR] = 1; nextGrid[idx] = grid[belowR];
                        }
                    } else if (type === 2) { // Water
                        if (grid[below] === 0) {
                            nextGrid[below] = 2; nextGrid[idx] = 0;
                        } else if (x > 0 && grid[belowL] === 0) {
                            nextGrid[belowL] = 2; nextGrid[idx] = 0;
                        } else if (x < cols - 1 && grid[belowR] === 0) {
                            nextGrid[belowR] = 2; nextGrid[idx] = 0;
                        } else if (x > 0 && grid[idx - 1] === 0) {
                            nextGrid[idx - 1] = 2; nextGrid[idx] = 0;
                        } else if (x < cols - 1 && grid[idx + 1] === 0) {
                            nextGrid[idx + 1] = 2; nextGrid[idx] = 0;
                        }
                    }
                }
            }
            grid = nextGrid;

            ctx.fillStyle = '#020617';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < grid.length; i++) {
                if (grid[i] === 0) continue;
                let x = (i % cols) * scale;
                let y = Math.floor(i / cols) * scale;
                if (grid[i] === 1) ctx.fillStyle = '#fcd34d'; // Sand
                if (grid[i] === 2) ctx.fillStyle = '#38bdf8'; // Water
                if (grid[i] === 3) ctx.fillStyle = '#64748b'; // Stone
                ctx.fillRect(x, y, scale, scale);
            }
            requestAnimationFrame(animate);
        };
        animate();
    }, [mode]);

    return (
        <div className="h-full bg-slate-950 relative overflow-hidden">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Pixel Sand"
                instructions={`A creative sandbox.\n\n1. Select Element: Choose Sand, Water, or Stone from the bottom menu.\n2. Draw: Click and drag to paint onto the screen.\n3. Physics: Watch the elements interact (Sand sinks in water, Stone blocks everything).`}
            />
            <div className="absolute top-6 left-6 z-10 flex gap-4">
                <button onClick={onBack} className="bg-black/50 text-white px-4 py-2 rounded-full font-bold text-sm uppercase flex items-center border border-white/10"><ArrowLeft size={16} className="mr-2"/> Exit</button>
                <button onClick={() => setShowHelp(true)} className="bg-black/50 text-white p-2 rounded-full border border-white/10"><HelpCircle /></button>
            </div>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/80 p-2 rounded-xl flex gap-2 border border-white/10 z-10 backdrop-blur-md">
                <button onClick={() => setMode(1)} className={`p-3 rounded-lg ${mode === 1 ? 'bg-yellow-500 text-black' : 'text-yellow-500 hover:bg-white/10'}`}><Box /></button>
                <button onClick={() => setMode(2)} className={`p-3 rounded-lg ${mode === 2 ? 'bg-sky-500 text-black' : 'text-sky-500 hover:bg-white/10'}`}><Droplets /></button>
                <button onClick={() => setMode(3)} className={`p-3 rounded-lg ${mode === 3 ? 'bg-slate-500 text-white' : 'text-slate-500 hover:bg-white/10'}`}><Mountain /></button>
                <button onClick={() => setMode(0)} className={`p-3 rounded-lg ${mode === 0 ? 'bg-red-500 text-white' : 'text-red-500 hover:bg-white/10'}`}><Eraser /></button>
            </div>

            <canvas ref={canvasRef} className="absolute inset-0 cursor-crosshair" />
        </div>
    );
};

export default PixelSand;