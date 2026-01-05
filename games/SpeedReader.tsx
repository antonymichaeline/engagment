import React, { useState, useEffect } from 'react';
import { ArrowLeft, HelpCircle, Play, Pause, Settings } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const SpeedReader: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [text, setText] = useState("Paste your text here to speed read. It will flash word by word.");
    const [words, setWords] = useState<string[]>([]);
    const [index, setIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [wpm, setWpm] = useState(300);
    const [showHelp, setShowHelp] = useState(true);
    const [setupMode, setSetupMode] = useState(true);

    useEffect(() => {
        let interval: any;
        if(isPlaying && index < words.length) {
            interval = setInterval(() => {
                setIndex(i => i + 1);
            }, 60000 / wpm);
        } else if (index >= words.length) {
            setIsPlaying(false);
        }
        return () => clearInterval(interval);
    }, [isPlaying, index, wpm, words]);

    const start = () => {
        setWords(text.split(/\s+/));
        setSetupMode(false);
        setIndex(0);
        setIsPlaying(true);
    };

    return (
        <div className="h-full bg-black flex flex-col items-center justify-center p-8">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="Speed Reader" instructions="Paste text. Set speed. Read word-by-word at high speed to train your brain." />
            
            {setupMode ? (
                <div className="w-full max-w-2xl space-y-6">
                    <div className="flex justify-between text-white">
                        <button onClick={onBack} className="flex items-center font-bold"><ArrowLeft className="mr-2"/> Back</button>
                        <h1 className="text-2xl font-bold">SPEED READER</h1>
                    </div>
                    <textarea value={text} onChange={e => setText(e.target.value)} className="w-full h-64 bg-zinc-900 border border-zinc-700 text-white p-4 rounded-xl" />
                    <div className="flex gap-4 items-center">
                        <label className="text-white font-bold">WPM:</label>
                        <input type="number" value={wpm} onChange={e => setWpm(parseInt(e.target.value))} className="bg-zinc-800 text-white p-2 rounded w-24 text-center"/>
                        <button onClick={start} className="flex-1 bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200">START READING</button>
                    </div>
                </div>
            ) : (
                <div className="text-center w-full">
                    <div className="text-9xl font-black text-white mb-20 h-32 flex items-center justify-center">
                        {words[index] || "DONE"}
                    </div>
                    <div className="w-full max-w-xl mx-auto h-2 bg-zinc-800 rounded-full mb-12">
                        <div className="h-full bg-white transition-all" style={{width: `${(index/words.length)*100}%`}}></div>
                    </div>
                    <div className="flex justify-center gap-8">
                        <button onClick={() => setIsPlaying(!isPlaying)} className="p-4 bg-zinc-800 rounded-full text-white hover:bg-zinc-700">
                            {isPlaying ? <Pause size={32}/> : <Play size={32}/>}
                        </button>
                        <button onClick={() => setSetupMode(true)} className="p-4 bg-zinc-800 rounded-full text-white hover:bg-zinc-700">
                            <Settings size={32}/>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SpeedReader;