import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, ArrowDown, Settings, Save } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const DEFAULT_DICTIONARY: Record<string, string> = {
    "tired": "currently at bandwidth capacity",
    "bad idea": "an area for optimization",
    "good": "value-add",
    "talk": "touch base",
    "meeting": "sync",
    "later": "circle back",
    "fix": "drill down",
    "help": "leverage resources",
    "busy": "swamped",
    "confused": "seeking clarity",
    "no": "let's park this for now",
    "yes": "aligned",
    "problem": "opportunity",
    "change": "pivot",
    "team": "human capital",
    "stop": "put a pin in it",
    "start": "hit the ground running",
    "try": "give it 110%",
    "idea": "thought leadership",
    "work": "action items",
    "think": "ideate",
    "plan": "roadmap",
    "goal": "north star",
    "money": "revenue stream",
    "expensive": "premium investment",
    "cheap": "cost-effective",
    "fast": "agile",
    "slow": "deliberate pace",
    "hard": "challenging",
    "easy": "low hanging fruit",
    "understand": "grok",
    "agree": "on the same page",
    "disagree": "offering a counter-perspective",
    "maybe": "tentative placeholder",
    "check": "sanity check",
    "send": "ping",
    "ask": "reach out",
    "tell": "cascade information",
    "finished": "shipped",
    "broken": "feature not bug",
    "old": "legacy",
    "new": "cutting edge",
    "friend": "strategic partner",
    "enemy": "competitor",
    "boss": "stakeholder",
    "worker": "resource",
    "fired": "transitioned",
    "hired": "onboarded",
    "learn": "upskill",
    "teach": "knowledge transfer"
};

const JargonBot: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [dictionary, setDictionary] = useState(DEFAULT_DICTIONARY);
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [showHelp, setShowHelp] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    
    // Convert dict to string for editing
    const [editString, setEditString] = useState("");

    const openEditor = () => {
        const str = Object.entries(dictionary).map(([k, v]) => `${k} = ${v}`).join('\n');
        setEditString(str);
        setIsEditing(true);
    };

    const saveDictionary = () => {
        const newDict: Record<string, string> = {};
        editString.split('\n').forEach(line => {
            const parts = line.split('=');
            if(parts.length === 2) {
                newDict[parts[0].trim().toLowerCase()] = parts[1].trim();
            }
        });
        setDictionary(newDict);
        setIsEditing(false);
    };

    const translate = () => {
        let text = input.toLowerCase();
        Object.keys(dictionary).forEach(key => {
            text = text.replace(new RegExp(`\\b${key}\\b`, 'gi'), dictionary[key]);
        });
        const fillers = ["moving forward,", "holistically,", "synergistically,", "at the end of the day,", "fundamentally,", "from a high level,"];
        text = fillers[Math.floor(Math.random()*fillers.length)] + " " + text;
        setOutput(text.toUpperCase());
    };

    return (
        <div className="h-full bg-blue-950 flex flex-col items-center justify-center p-8 font-mono relative">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Jargon Bot"
                instructions={`1. Input: Type a normal human sentence (e.g., "I am tired and want to go home").\n2. Translate: Click the button to convert it into Corporate Speak.\n3. Laugh: Read the result in your best CEO voice.`}
            />
            
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10">
                <button onClick={onBack} className="text-blue-300 hover:text-white font-bold flex items-center"><ArrowLeft className="mr-2"/> EXIT</button>
                <div className="flex gap-4">
                    <button onClick={() => setShowHelp(true)} className="text-blue-300 hover:text-white"><HelpCircle /></button>
                    <button onClick={openEditor} className="flex items-center text-blue-300 hover:text-white font-bold border border-blue-800 px-3 py-1 rounded bg-blue-900/50">
                        <Settings size={14} className="mr-2"/> Dictionary
                    </button>
                </div>
            </div>

            <h1 className="text-4xl font-bold text-blue-200 mb-12 text-center">CORPORATE TRANSLATOR v2.0</h1>

            {isEditing ? (
                <div className="w-full max-w-2xl bg-slate-900 p-6 rounded-xl border border-blue-500 shadow-2xl z-20">
                    <h3 className="text-white font-bold mb-4">EDIT DICTIONARY (Format: word = translation)</h3>
                    <textarea 
                        value={editString} 
                        onChange={(e) => setEditString(e.target.value)}
                        className="w-full h-64 bg-black border border-blue-700 text-green-400 p-4 font-mono text-sm rounded mb-4 focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                        <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-blue-400 hover:text-white">Cancel</button>
                        <button onClick={saveDictionary} className="px-6 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-500 flex items-center">
                            <Save size={16} className="mr-2"/> Save
                        </button>
                    </div>
                </div>
            ) : (
                <div className="w-full max-w-2xl space-y-8">
                    <textarea 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter human language here..."
                        className="w-full h-32 bg-blue-900/50 border-2 border-blue-500 rounded-xl p-6 text-xl text-white placeholder-blue-400 focus:outline-none focus:border-blue-300"
                    />
                    
                    <div className="flex justify-center">
                        <button onClick={translate} className="bg-blue-500 hover:bg-blue-400 text-black px-8 py-3 rounded-full font-bold text-lg flex items-center shadow-lg hover:scale-105 transition-transform">
                            <ArrowDown className="mr-2" /> SYNERGIZE
                        </button>
                    </div>

                    <div className="w-full h-32 bg-black border-2 border-green-500 rounded-xl p-6 text-xl text-green-400 font-bold overflow-y-auto shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                        {output || "> WAITING FOR INPUT..."}
                    </div>
                </div>
            )}
        </div>
    );
};

export default JargonBot;