import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, HelpCircle, Mic } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const VoiceViz: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showHelp, setShowHelp] = useState(true);
    const [isListening, setIsListening] = useState(false);

    const startMic = async () => {
        setIsListening(true);
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const src = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');

        const draw = () => {
            if(!ctx || !canvas) return;
            requestAnimationFrame(draw);
            analyser.getByteFrequencyData(dataArray);
            
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            const radius = 100;

            ctx.beginPath();
            for(let i = 0; i < bufferLength; i++) {
                const v = dataArray[i] / 128.0;
                const r = radius + (v * 100);
                const angle = (i / bufferLength) * Math.PI * 2;
                const x = cx + Math.cos(angle) * r;
                const y = cy + Math.sin(angle) * r;
                
                if(i===0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.strokeStyle = '#00ffcc';
            ctx.lineWidth = 5;
            ctx.stroke();
        };
        draw();
    };

    useEffect(() => {
        const c = canvasRef.current;
        if(c) { c.width = window.innerWidth; c.height = window.innerHeight; }
    }, []);

    return (
        <div className="h-full bg-black flex flex-col items-center justify-center relative">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="Voice Visualizer" instructions="Allow microphone access. Speak, sing, or clap to see your voice turn into geometry." />
            <button onClick={onBack} className="absolute top-6 left-6 text-white font-bold z-20 flex items-center"><ArrowLeft className="mr-2"/> EXIT</button>
            
            {!isListening && (
                <button onClick={startMic} className="z-10 bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-full font-bold flex items-center text-xl">
                    <Mic className="mr-2"/> Enable Mic
                </button>
            )}
            
            <canvas ref={canvasRef} className="absolute inset-0" />
        </div>
    );
};

export default VoiceViz;