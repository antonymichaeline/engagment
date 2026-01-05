import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, FileText, Send, User } from 'lucide-react';
import HelpModal from '../components/HelpModal';

type Mode = 'story' | 'truths';

const CONFIG: Record<Mode, {title: string, help: string, icon: any}> = {
    story: { title: "Story Chain", help: "Collaborative writing. The Host starts a sentence. Players take turns adding ONE sentence to build a chaotic story.", icon: FileText },
    truths: { title: "Two Truths, One Lie", help: "A player inputs 3 statements. The team votes on which one is the lie before revealing.", icon: User },
};

const TextChain: React.FC<{ mode: Mode, onBack: () => void }> = ({ mode, onBack }) => {
    const config = CONFIG[mode];
    const [showHelp, setShowHelp] = useState(true);
    
    // Story State
    const [story, setStory] = useState<string[]>(["Once upon a time in the office..."]);
    const [input, setInput] = useState("");

    // Truths State
    const [statements, setStatements] = useState(["", "", ""]);
    const [lieIndex, setLieIndex] = useState<number | null>(null);
    const [revealed, setRevealed] = useState(false);

    const addToStory = () => {
        if(input.trim()) {
            setStory([...story, input]);
            setInput("");
        }
    };

    return (
        <div className="h-full bg-slate-100 flex flex-col items-center p-8 relative font-serif text-slate-900">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title={config.title} instructions={config.help} />
            
            <div className="absolute top-6 left-6 z-20 flex gap-4">
                <button onClick={onBack} className="bg-slate-300 hover:bg-slate-400 text-slate-800 px-4 py-2 rounded-full font-bold text-sm uppercase flex items-center"><ArrowLeft size={16} className="mr-2"/> EXIT</button>
                <button onClick={() => setShowHelp(true)} className="bg-slate-300 hover:bg-slate-400 text-slate-800 p-2 rounded-full"><HelpCircle /></button>
            </div>

            {mode === 'story' && (
                <div className="w-full max-w-3xl flex flex-col h-full pt-16">
                    <div className="flex-1 bg-white p-12 shadow-xl rounded-t-xl overflow-y-auto mb-4 border border-slate-200">
                        <h1 className="text-4xl font-bold mb-8 text-center border-b pb-4">The Chronicles of Us</h1>
                        <p className="text-xl leading-relaxed">
                            {story.map((s, i) => (
                                <span key={i} className={i % 2 === 0 ? "text-slate-900" : "text-blue-700"}>{s} </span>
                            ))}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <input 
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && addToStory()}
                            placeholder="Add the next sentence..."
                            className="flex-1 p-4 rounded-xl border border-slate-300 shadow-sm focus:outline-none focus:border-blue-500 font-sans"
                        />
                        <button onClick={addToStory} className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-xl shadow-lg"><Send/></button>
                    </div>
                </div>
            )}

            {mode === 'truths' && (
                <div className="w-full max-w-2xl pt-16">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-200">
                        <h2 className="text-center font-sans font-bold text-2xl mb-8 uppercase text-slate-400">Enter 3 Statements</h2>
                        
                        <div className="space-y-4 mb-8">
                            {[0,1,2].map(i => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="font-bold font-sans text-slate-300">#{i+1}</div>
                                    <input 
                                        value={statements[i]}
                                        onChange={e => {const n = [...statements]; n[i] = e.target.value; setStatements(n)}}
                                        className="flex-1 border-b-2 border-slate-200 p-2 focus:outline-none focus:border-blue-500 font-sans text-lg"
                                        placeholder="Type statement here..."
                                    />
                                    <input 
                                        type="radio" 
                                        name="lie" 
                                        checked={lieIndex === i}
                                        onChange={() => setLieIndex(i)}
                                        className="w-6 h-6 accent-red-500 cursor-pointer"
                                        title="Mark as Lie"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => setRevealed(true)} className="flex-1 bg-slate-900 text-white font-sans font-bold py-4 rounded-xl hover:bg-slate-800">
                                Reveal Lie
                            </button>
                            <button onClick={() => {setRevealed(false); setStatements(["","",""]); setLieIndex(null)}} className="bg-slate-200 text-slate-900 font-sans font-bold px-6 rounded-xl hover:bg-slate-300">
                                Clear
                            </button>
                        </div>

                        {revealed && lieIndex !== null && (
                            <div className="mt-8 text-center animate-in zoom-in font-sans">
                                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">The Lie Was</div>
                                <div className="text-3xl font-black text-red-500">Statement #{lieIndex + 1}</div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TextChain;