import React, { useState } from 'react';
import { ArrowLeft, Shuffle, Eye, EyeOff, Settings, Save, HelpCircle } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const DEFAULT_PROMPTS = [
    { phrase: "Raining Cats and Dogs", emojis: "🌧️ 🐱 🐶" }, { phrase: "Time is Money", emojis: "⏳ ➡️ 💰" }, { phrase: "Piece of Cake", emojis: "🍰" }, { phrase: "Spill the Beans", emojis: "🫗 🫘" }, { phrase: "Cool as a Cucumber", emojis: "😎 🥒" },
    { phrase: "Break a Leg", emojis: "🦵 🔨" }, { phrase: "Remote Work", emojis: "🏠 💻 ☕" }, { phrase: "Zoom Fatigue", emojis: "📹 🥱 💤" }, { phrase: "Titanic", emojis: "🚢 🧊 🥶 🎻 ⬇️" }, { phrase: "Lord of the Rings", emojis: "🧙‍♂️ 💍 🌋 👁️ 👣" },
    { phrase: "Jurassic Park", emojis: "🦖 🧬 🚙 ⛈️ 🏃" }, { phrase: "Charlie & Choc Factory", emojis: "🍫 🎫 🏭 👦 🎩" }, { phrase: "Ratatouille", emojis: "🐀 👨‍🍳 🍲 🇫🇷 🍝" }, { phrase: "The Lion King", emojis: "🦁 👑 🐗 🐵 🌅" }, { phrase: "The Matrix", emojis: "💊 🕶️ 🐇 💻 🥋" },
    { phrase: "Ghostbusters", emojis: "👻 🚫 👨‍🔬 🚑 🌆" }, { phrase: "IT", emojis: "🤡 🎈 🧒 🌧️ 😱" }, { phrase: "Jaws", emojis: "🦈 🏖️ 🚤 🩸 👮" }, { phrase: "Harry Potter", emojis: "⚡ 👓 🪄 🏰" }, { phrase: "Star Wars", emojis: "✨ ⚔️ 🚀 🤖 👹" },
    { phrase: "Spiderman", emojis: "🕸️ 🕷️ 🏙️ 📸 🦸" }, { phrase: "Forrest Gump", emojis: "🏃 🍫 🦐 🏓" }, { phrase: "Finding Nemo", emojis: "🐟 🌊 🦷 🐢 🤡" }, { phrase: "Up", emojis: "🎈 🏠 👴 👦 🐕" }, { phrase: "Frozen", emojis: "❄️ ☃️ 👑 🦌 👧" },
    { phrase: "Back to the Future", emojis: "🚗 ⚡ 🕰️ 🛹 👨‍🔬" }, { phrase: "Men in Black", emojis: "👽 🕶️ 🔫 👔" }, { phrase: "Toy Story", emojis: "🤠 🧑‍🚀 🦖 🥔 🧸" }, { phrase: "Home Alone", emojis: "🏠 😱 👦 🎄 🔨" }, { phrase: "Inception", emojis: "🌀 😴 🏢 🚐 🎢" },
    { phrase: "Avatar", emojis: "🔵 🌲 🐉 🏹 🌌" }, { phrase: "E.T.", emojis: "👽 🚲 🌕 👉 🍬" }, { phrase: "Rocky", emojis: "🥊 🥩 🏃 🏛️ 👁️" }, { phrase: "The Avengers", emojis: "🛡️ 🔨 🤖 🏹 🦸" }, { phrase: "Shrek", emojis: "👹 🐴 🏰 👸 🧅" },
    { phrase: "Hunger Games", emojis: "🏹 🔥 🐦 👧 🎂" }, { phrase: "Pirates of Caribbean", emojis: "🏴‍☠️ 🦜 🚢 💰 🐙" }, { phrase: "Breaking Bad", emojis: "⚗️ 💎 🚐 👨‍🏫 🍗" }, { phrase: "Squid Game", emojis: "🦑 🟢 🔴 🍪 💰" }, { phrase: "Stranger Things", emojis: "🚲 🧇 👹 💡 👃" },
    { phrase: "The Office", emojis: "📄 🖇️ ☕ 👔 📹" }, { phrase: "Friends", emojis: "☕ 🛋️ ⛲ 👫 🏙️" }, { phrase: "Game of Thrones", emojis: "🐉 🐺 👑 ❄️ 🍷" }, { phrase: "Walking Dead", emojis: "🧟 🔫 🤠 🦇 🏕️" }, { phrase: "Crown", emojis: "👑 🇬🇧 🏰 👸 ☕" },
    { phrase: "Cold Turkey", emojis: "🥶 🦃" }, { phrase: "Early Bird", emojis: "🌅 🐦" }, { phrase: "Night Owl", emojis: "🌙 🦉" }, { phrase: "Elephant in the Room", emojis: "🐘 🏠" }, { phrase: "When Pigs Fly", emojis: "🐖 💸" }
];

const EmojiCharades: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [prompts, setPrompts] = useState(DEFAULT_PROMPTS);
    const [current, setCurrent] = useState(prompts[0]);
    const [revealed, setRevealed] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(prompts.map(p => `${p.phrase} | ${p.emojis}`).join('\n'));
    const [showHelp, setShowHelp] = useState(false);

    const next = () => {
        const r = Math.floor(Math.random() * prompts.length);
        setCurrent(prompts[r]);
        setRevealed(false);
    }

    const saveEdit = () => {
        const parsed = editText.split('\n').map(line => {
            const parts = line.split('|');
            return { phrase: parts[0]?.trim() || "Empty", emojis: parts[1]?.trim() || "❓" };
        }).filter(x => x.phrase.length > 0);
        setPrompts(parsed);
        setIsEditing(false);
        next();
    }

    return (
        <div className="h-full bg-slate-900 flex flex-col items-center justify-center p-8 relative">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Emoji Noir"
                instructions={`1. Guess: Show the emojis to the room. The first person to guess the Movie, TV Show, or Phrase wins a point.\n\n2. Reveal: Click 'Reveal Answer' to confirm.\n\n3. Next: Click 'New Puzzle' to continue.`}
            />
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center">
                <button onClick={onBack} className="text-slate-500 hover:text-white flex items-center font-bold text-sm"><ArrowLeft size={16} className="mr-2"/> BACK</button>
                <div className="flex gap-2">
                     <button onClick={() => setShowHelp(true)} className="text-slate-500 hover:text-white"><HelpCircle /></button>
                     <button onClick={() => {setIsEditing(!isEditing); setEditText(prompts.map(p => `${p.phrase} | ${p.emojis}`).join('\n'))}} className="text-slate-500 bg-black/40 px-3 py-1 rounded text-xs uppercase font-bold hover:text-white"><Settings size={14} className="inline mr-1"/> Setup</button>
                </div>
            </div>
            
            <h1 className="text-3xl font-black text-white mb-12 tracking-tighter">EMOJI NOIR</h1>

             {isEditing ? (
                 <div className="bg-white rounded-xl p-6 w-full max-w-2xl h-[60vh] flex flex-col shadow-2xl z-20">
                    <h2 className="text-slate-900 font-bold mb-4 uppercase text-sm">Edit Deck (Format: Answer | Emojis)</h2>
                    <textarea value={editText} onChange={e => setEditText(e.target.value)} className="flex-1 border border-slate-200 p-4 rounded text-slate-800 text-sm focus:outline-none focus:border-slate-500 resize-none font-mono"/>
                    <button onClick={saveEdit} className="mt-4 bg-slate-900 hover:bg-slate-700 text-white px-6 py-2 rounded font-bold flex items-center justify-center"><Save size={16} className="mr-2" /> Save</button>
                </div>
             ) : (
                <div className="w-full max-w-2xl flex flex-col items-center">
                    <div className="bg-slate-800 p-12 rounded-3xl border border-slate-700 text-center w-full shadow-2xl">
                        <div className="text-8xl md:text-9xl mb-8 animate-bounce leading-relaxed py-8">{current.emojis}</div>
                        
                        <div className="h-20 flex items-center justify-center">
                            {revealed ? (
                                <div className="text-3xl font-bold text-green-400 font-mono tracking-wider">{current.phrase}</div>
                            ) : (
                                <div className="text-slate-600 text-xl font-mono">******************</div>
                            )}
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button onClick={() => setRevealed(!revealed)} className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-xl font-bold flex items-center transition-colors">
                            {revealed ? <EyeOff className="mr-2"/> : <Eye className="mr-2"/>} {revealed ? 'Hide Answer' : 'Reveal Answer'}
                        </button>
                        <button onClick={next} className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold flex items-center shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-transform hover:scale-105">
                            <Shuffle className="mr-2"/> New Puzzle
                        </button>
                    </div>
                </div>
             )}
             <div className="absolute bottom-6 left-6 text-white/30 text-xs">
                HOW TO PLAY: Guess the movie, idiom, or phrase based on the emojis shown.
            </div>
        </div>
    );
}

export default EmojiCharades;