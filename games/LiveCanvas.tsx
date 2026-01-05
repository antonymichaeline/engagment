import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, HelpCircle, Download, Trash2, Type, MapPin, Palette, Sticker, PenTool } from 'lucide-react';
import HelpModal from '../components/HelpModal';

type Mode = 'whiteboard' | 'wordcloud' | 'kudowall' | 'mappin' | 'swag';

const CONFIG: Record<Mode, {title: string, help: string, icon: any}> = {
    whiteboard: { title: "Collaborative Whiteboard", help: "A shared space to draw concepts. One person draws, others guess in chat.", icon: PenTool },
    wordcloud: { title: "Word Cloud Live", help: "Ask: 'How are you feeling?'. Type words to populate the screen. Duplicates grow larger.", icon: Type },
    kudowall: { title: "Kudo Wall", help: "Type a 'Thank You' note to a colleague. Post it to the wall to boost morale.", icon: Sticker },
    mappin: { title: "Where in the World?", help: "Click the map to drop a pin on your dream destination or current location.", icon: MapPin },
    swag: { title: "Design a Swag Item", help: "Draw on the T-Shirt template to design the best (or worst) company merch.", icon: Palette }
};

const LiveCanvas: React.FC<{ mode: Mode, onBack: () => void }> = ({ mode, onBack }) => {
    const config = CONFIG[mode];
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showHelp, setShowHelp] = useState(true);
    const [input, setInput] = useState("");
    const [items, setItems] = useState<{x: number, y: number, text?: string, color?: string, size?: number}[]>([]);
    const [isDrawing, setIsDrawing] = useState(false);

    // Setup Canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        if(!ctx) return;
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Draw Backgrounds
        if(mode === 'mappin') {
            const img = new Image();
            img.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg';
            img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
        
        if(mode === 'swag') {
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(0,0, canvas.width, canvas.height);
            // Draw T-Shirt Outline
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 5;
            ctx.beginPath();
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            ctx.moveTo(cx - 150, cy - 200); // Neck L
            ctx.lineTo(cx + 150, cy - 200); // Neck R
            ctx.lineTo(cx + 250, cy - 100); // Sleeve R
            ctx.lineTo(cx + 200, cy); // Armpit R
            ctx.lineTo(cx + 200, cy + 250); // Bottom R
            ctx.lineTo(cx - 200, cy + 250); // Bottom L
            ctx.lineTo(cx - 200, cy); // Armpit L
            ctx.lineTo(cx - 250, cy - 100); // Sleeve L
            ctx.closePath();
            ctx.stroke();
            ctx.fillStyle = '#334155';
            ctx.fill();
        }
    }, [mode]);

    const handleInteract = (e: React.MouseEvent) => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const ctx = canvas.getContext('2d');

        if(mode === 'whiteboard' || mode === 'swag') {
            if(e.buttons !== 1) return;
            if(!isDrawing) { ctx?.beginPath(); ctx?.moveTo(x, y); setIsDrawing(true); }
            else { ctx?.lineTo(x, y); ctx!.strokeStyle = mode === 'swag' ? '#00ffcc' : '#000'; ctx!.lineWidth = 3; ctx?.stroke(); }
        } else if (mode === 'mappin') {
            // Drop Pin
            ctx!.fillStyle = '#ef4444';
            ctx!.beginPath();
            ctx!.arc(x, y, 8, 0, Math.PI*2);
            ctx!.fill();
            // Label
            if(input) {
                ctx!.fillStyle = '#fff';
                ctx!.font = '12px sans-serif';
                ctx!.fillText(input, x + 10, y);
            }
        }
    };

    const addItem = () => {
        if(!input.trim()) return;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if(!ctx || !canvas) return;

        if(mode === 'wordcloud') {
            const size = Math.random() * 40 + 20;
            const x = Math.random() * (canvas.width - 100);
            const y = Math.random() * (canvas.height - 100) + 50;
            ctx.font = `bold ${size}px Inter`;
            ctx.fillStyle = `hsl(${Math.random()*360}, 70%, 60%)`;
            ctx.fillText(input, x, y);
        }
        
        if(mode === 'kudowall') {
            const x = Math.random() * (canvas.width - 200);
            const y = Math.random() * (canvas.height - 200) + 50;
            // Sticky Note
            ctx.fillStyle = '#fef08a'; // Yellow
            ctx.fillRect(x, y, 200, 150);
            ctx.fillStyle = '#000';
            ctx.font = '16px cursive';
            // Simple wrap
            ctx.fillText(input.substring(0, 20), x+10, y+30);
            ctx.fillText(input.substring(20, 40), x+10, y+50);
            ctx.fillText(input.substring(40, 60), x+10, y+70);
        }

        setInput("");
    };

    return (
        <div className={`h-full flex flex-col relative overflow-hidden ${mode === 'whiteboard' ? 'bg-white text-black' : 'bg-slate-900 text-white'}`}>
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title={config.title} instructions={config.help} />
            
            <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-10 pointer-events-none">
                <div className="flex gap-2 pointer-events-auto">
                    <button onClick={onBack} className="bg-black/20 backdrop-blur px-4 py-2 rounded-full font-bold flex items-center hover:bg-black/40 text-sm"><ArrowLeft size={16} className="mr-2"/> EXIT</button>
                    <button onClick={() => setShowHelp(true)} className="bg-black/20 backdrop-blur p-2 rounded-full hover:bg-black/40"><HelpCircle size={20}/></button>
                </div>
                <div className="flex gap-2 pointer-events-auto">
                    <button onClick={() => {const c=canvasRef.current; c?.getContext('2d')?.clearRect(0,0,c.width,c.height)}} className="bg-red-500/20 text-red-500 hover:bg-red-500/40 p-2 rounded-full"><Trash2 size={20}/></button>
                </div>
            </div>

            <canvas 
                ref={canvasRef} 
                className="absolute inset-0 cursor-crosshair touch-none"
                onMouseDown={(e) => { if(mode==='whiteboard' || mode==='swag') setIsDrawing(false); handleInteract(e); }}
                onMouseMove={handleInteract}
                onMouseUp={() => setIsDrawing(false)}
                onClick={handleInteract}
            />

            {(mode === 'wordcloud' || mode === 'kudowall' || mode === 'mappin') && (
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-lg flex gap-2 z-10 px-4">
                    <input 
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && addItem()}
                        placeholder={mode === 'kudowall' ? "Type a Thank You note..." : mode === 'mappin' ? "Your Name (Optional)" : "Type a word..."}
                        className="flex-1 bg-white text-black px-6 py-3 rounded-full shadow-xl font-bold focus:outline-none border-2 border-indigo-500"
                    />
                    {(mode === 'wordcloud' || mode === 'kudowall') && (
                        <button onClick={addItem} className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold shadow-xl hover:bg-indigo-500">POST</button>
                    )}
                </div>
            )}
        </div>
    );
};

export default LiveCanvas;