import React, { useState } from 'react';
import { ArrowLeft, Hammer, HelpCircle, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpModal from '../components/HelpModal';

const StressWall: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [bricks, setBricks] = useState<{id: number, text: string}[]>([]);
    const [input, setInput] = useState("");
    const [showHelp, setShowHelp] = useState(true);

    const addBrick = () => {
        if(!input.trim()) return;
        setBricks([...bricks, { id: Date.now(), text: input }]);
        setInput("");
    };

    const smashBrick = (id: number) => {
        setBricks(bricks.filter(b => b.id !== id));
        // Simple vibration pattern
        if(navigator.vibrate) navigator.vibrate(50);
    };

    return (
        <div className="h-full bg-stone-900 flex flex-col relative overflow-hidden">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="The Wall of Worry"
                instructions={`1. Vent: Ask the team "What is stressing you out right now?" (Deadlines, WiFi, Coffee machine broke).\n2. Build: Type their answers to build a brick wall.\n3. Smash: Click the bricks to smash them with a virtual hammer!`}
            />
            <div className="p-6 flex justify-between items-center z-10 bg-stone-950/50 backdrop-blur">
                <button onClick={onBack} className="text-stone-400 hover:text-white flex items-center font-bold text-sm"><ArrowLeft size={16} className="mr-2"/> EXIT</button>
                <button onClick={() => setShowHelp(true)} className="text-stone-400 hover:text-white"><HelpCircle /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 flex flex-wrap content-start gap-1 justify-center bg-[url('https://www.transparenttextures.com/patterns/brick-wall.png')]">
                <AnimatePresence>
                    {bricks.map((brick) => (
                        <motion.div
                            key={brick.id}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 1.5, opacity: 0, rotate: Math.random() * 45 }}
                            onClick={() => smashBrick(brick.id)}
                            className="w-32 h-16 md:w-48 md:h-24 bg-red-700 border-b-4 border-r-4 border-red-900 shadow-xl flex items-center justify-center p-2 text-center cursor-pointer hover:bg-red-600 transition-colors relative group"
                        >
                            <span className="font-black text-white text-xs md:text-sm uppercase leading-tight pointer-events-none drop-shadow-md">{brick.text}</span>
                            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/20 transition-colors flex items-center justify-center">
                                <Hammer className="text-white opacity-0 group-hover:opacity-100 transform -rotate-45" size={32} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {bricks.length === 0 && (
                    <div className="text-stone-500 font-bold text-2xl mt-20 opacity-50">THE WALL IS CLEAR</div>
                )}
            </div>

            <div className="p-4 bg-stone-950 flex gap-2">
                <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addBrick()}
                    placeholder="Type a stressor (e.g. 'Monday Morning')..."
                    className="flex-1 bg-stone-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button onClick={addBrick} className="bg-red-600 hover:bg-red-500 text-white px-6 rounded-lg font-bold flex items-center">
                    <Plus className="mr-2"/> Add Brick
                </button>
            </div>
        </div>
    );
};

export default StressWall;