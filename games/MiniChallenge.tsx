import React, { useState, useEffect } from 'react';
import { ArrowLeft, HelpCircle, Play, Settings, Save } from 'lucide-react';
import HelpModal from '../components/HelpModal';

interface MiniGameConfig {
    id: string;
    title: string;
    prompts: string[];
    timer: number; // 0 for no timer
    help: string;
    color: string;
    actionLabel: string;
}

const GAMES: Record<string, MiniGameConfig> = {
    'scavenger': {
        id: 'scavenger', title: 'Desktop Scavenger Hunt',
        prompts: ["Find a photo of a sunset", "Find a meme you saved", "Find a PDF with a boring name", "Find a photo of food", "Find a file older than 5 years"],
        timer: 60, help: "Host reads the prompt. Everyone races to find that file/photo on their computer and share their screen.", color: "bg-emerald-900", actionLabel: "Next Hunt"
    },
    'camo': {
        id: 'camo', title: 'Background Camo',
        prompts: ["Match your shirt", "Become a floating head", "Blend into a forest", "Disappear completely"],
        timer: 90, help: "Change your Zoom/Teams virtual background to match your outfit so you disappear.", color: "bg-stone-900", actionLabel: "New Challenge"
    },
    'colorhunt': {
        id: 'colorhunt', title: 'The Color Hunt',
        prompts: ["Find something TEAL", "Find something NEON", "Find something SPARKLY", "Find something ORGANIC", "Find something ROUND"],
        timer: 30, help: "Run around your house! Find an object matching the prompt and hold it up to the camera before time runs out.", color: "bg-pink-900", actionLabel: "Next Color"
    },
    'cloud': {
        id: 'cloud', title: 'Cloud Gazing',
        prompts: ["https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=800", "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=800", "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800"],
        timer: 0, help: "Look at the cloud image. Type in the chat what shape you see (e.g. 'A bunny eating pizza').", color: "bg-sky-900", actionLabel: "Next Cloud"
    },
    'map': {
        id: 'map', title: 'Map From Memory',
        prompts: ["Draw the World Map", "Draw your Country", "Draw your Office Floorplan", "Draw the Logo of a famous brand"],
        timer: 120, help: "Open Paint or a Whiteboard. Try to draw the prompt from memory. Compare results.", color: "bg-blue-900", actionLabel: "Next Map"
    },
    'backward': {
        id: 'backward', title: 'Backward Words',
        prompts: ["TEAM", "COFFEE", "SYNERGY", "DEADLINE", "ZOOM", "FRIDAY"],
        timer: 0, help: "Host reads the word BACKWARDS (e.g. 'MAET'). Team must type the correct word ('TEAM') in chat.", color: "bg-purple-900", actionLabel: "Next Word"
    },
    'statues': {
        id: 'statues', title: 'Statues',
        prompts: ["Working hard", "Surprised cat", "Victory pose", "Thinking deeply", "Asleep"],
        timer: 10, help: "When the countdown hits zero, FREEZE in the pose described. Hold it until the host says relax.", color: "bg-orange-900", actionLabel: "New Pose"
    },
    'silent': {
        id: 'silent', title: 'Silent 60',
        prompts: ["Breathe", "Observe", "Relax", "Listen"],
        timer: 60, help: "Sit in total silence for 60 seconds. No typing, no talking. Just exist.", color: "bg-black", actionLabel: "Start Silence"
    },
    'touchblue': {
        id: 'touchblue', title: 'Touch Blue',
        prompts: ["Touch Blue", "Touch Red", "Touch Metal", "Touch Wood", "Touch Something Soft"],
        timer: 15, help: "Find an object of the specified material/color and touch it to your webcam lens.", color: "bg-indigo-900", actionLabel: "Next Command"
    },
    'slowmo': {
        id: 'slowmo', title: 'Slow Motion Race',
        prompts: ["Raise Hand", "Touch Nose", "Drink Water", "High Five"],
        timer: 30, help: "Perform the action as SLOWLY as possible. The person who finishes last wins.", color: "bg-zinc-900", actionLabel: "Next Race"
    }
};

const MiniChallenge: React.FC<{ mode: string, onBack: () => void }> = ({ mode, onBack }) => {
    const defaultConfig = GAMES[mode] || GAMES['statues'];
    
    // State
    const [prompts, setPrompts] = useState<string[]>(defaultConfig.prompts);
    const [index, setIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(defaultConfig.timer);
    const [isActive, setIsActive] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    
    // Edit Mode State
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(defaultConfig.prompts.join('\n'));

    useEffect(() => {
        let interval: any;
        if(isActive && timeLeft > 0) {
            interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const next = () => {
        let n = Math.floor(Math.random() * prompts.length);
        setIndex(n);
        setTimeLeft(defaultConfig.timer);
        setIsActive(true);
    };

    const saveEdit = () => {
        const newPrompts = editText.split('\n').filter(s => s.trim().length > 0);
        if(newPrompts.length > 0) {
            setPrompts(newPrompts);
            setIndex(0);
            setIsEditing(false);
        } else {
            alert("List cannot be empty");
        }
    };

    const current = prompts[index];
    const isImage = current?.startsWith('http');

    return (
        <div className={`h-full ${defaultConfig.color} flex flex-col items-center justify-center relative overflow-hidden`}>
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title={defaultConfig.title} instructions={defaultConfig.help} />
            
            <div className="absolute top-6 left-6 flex gap-4 z-20 w-[calc(100%-48px)] justify-between">
                <div className="flex gap-4">
                    <button onClick={onBack} className="text-white/50 hover:text-white font-bold flex items-center bg-black/20 px-3 py-1 rounded"><ArrowLeft size={16} className="mr-2"/> EXIT</button>
                    <button onClick={() => setShowHelp(true)} className="text-white/50 hover:text-white"><HelpCircle /></button>
                </div>
                <button 
                    onClick={() => { setIsEditing(!isEditing); setEditText(prompts.join('\n')); }} 
                    className="text-white/70 hover:text-white flex items-center text-xs font-bold uppercase bg-black/20 px-3 py-1 rounded border border-white/10"
                >
                    <Settings size={14} className="mr-2"/> Setup / Edit
                </button>
            </div>

            <div className="w-full max-w-4xl px-8 z-10 flex flex-col items-center">
                
                {isEditing ? (
                    <div className="bg-white text-slate-900 rounded-xl p-6 w-full shadow-2xl">
                        <h2 className="font-bold mb-4 uppercase text-sm flex items-center"><Settings size={16} className="mr-2"/> Edit Game Content</h2>
                        <div className="mb-2 text-xs text-slate-500">Enter one item per line. URLs act as images.</div>
                        <textarea 
                            value={editText} 
                            onChange={(e) => setEditText(e.target.value)} 
                            className="w-full h-64 border border-slate-300 rounded p-3 font-mono text-sm focus:outline-none focus:border-blue-500"
                        />
                        <button onClick={saveEdit} className="mt-4 bg-slate-900 text-white px-6 py-2 rounded font-bold flex items-center hover:bg-slate-700">
                            <Save size={16} className="mr-2"/> Save Changes
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="mb-12 w-full flex justify-center">
                            {isImage ? (
                                <img src={current} alt="Prompt" className="max-h-[50vh] rounded-xl shadow-2xl border-4 border-white/10" />
                            ) : (
                                <div className="text-4xl md:text-7xl font-black text-white drop-shadow-lg tracking-tight leading-tight text-center break-words w-full">
                                    {mode === 'backward' ? current.split('').reverse().join('') : current}
                                </div>
                            )}
                        </div>

                        {defaultConfig.timer > 0 && (
                            <div className="text-6xl font-mono font-bold text-white/80 mb-12">
                                {timeLeft}s
                            </div>
                        )}

                        <button onClick={next} className="px-12 py-4 bg-white text-black font-bold text-xl rounded-full hover:scale-105 transition-transform flex items-center shadow-xl">
                            <Play className="mr-3" fill="currentColor" /> {defaultConfig.actionLabel}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default MiniChallenge;