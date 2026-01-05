import React, { useState } from 'react';
import { ArrowLeft, RefreshCw, Brain, Settings, Save, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import HelpModal from '../components/HelpModal';

const DEFAULT_DATA = [
    { o1: "Looney Toons", o2: "Looney Tunes", a: "Looney Tunes" },
    { o1: "Monopoly Man has Monocle", o2: "No Monocle", a: "No Monocle" },
    { o1: "Kit-Kat", o2: "Kit Kat (No Dash)", a: "Kit Kat (No Dash)" },
    { o1: "Curious George had a tail", o2: "No tail", a: "No tail" },
    { o1: "C-3PO is all Gold", o2: "Has one Silver leg", a: "Has one Silver leg" },
    { o1: "Fruit of the Loom Cornucopia", o2: "Just Fruit", a: "Just Fruit" },
    { o1: "Pikachu has black tail tip", o2: "Yellow tail", a: "Yellow tail" },
    { o1: "We Are The Champions... of the world!", o2: "Song ends without 'of the world'", a: "Ends without 'of the world'" },
    { o1: "Oscar Meyer", o2: "Oscar Mayer", a: "Oscar Mayer" },
    { o1: "Sketchers", o2: "Skechers", a: "Skechers" },
    { o1: "Jiffy Peanut Butter", o2: "Jif Peanut Butter", a: "Jif Peanut Butter" },
    { o1: "Flintstones", o2: "Flinstones", a: "Flintstones" },
    { o1: "Sex in the City", o2: "Sex and the City", a: "Sex and the City" },
    { o1: "Luke, I am your father", o2: "No, I am your father", a: "No, I am your father" },
    { o1: "Life is like a box of chocolates", o2: "Life was like a box of chocolates", a: "Life was like a box of chocolates" },
    { o1: "Mirror, Mirror on the wall", o2: "Magic Mirror on the wall", a: "Magic Mirror on the wall" },
    { o1: "Febreeze", o2: "Febreze", a: "Febreze" },
    { o1: "Double Stuf Oreos", o2: "Double Stuff Oreos", a: "Double Stuf Oreos" },
    { o1: "Captain Crunch", o2: "Cap'n Crunch", a: "Cap'n Crunch" },
    { o1: "Fruit Loops", o2: "Froot Loops", a: "Froot Loops" },
    { o1: "Cheez-It", o2: "Cheez-Its", a: "Cheez-It" },
    { o1: "Coca-Cola Logo: Dash high", o2: "Dash low", a: "Dash high" },
    { o1: "Mickey Mouse suspenders", o2: "No suspenders", a: "No suspenders" },
    { o1: "Shaggy's Adam's Apple", o2: "No Adam's Apple", a: "No Adam's Apple" },
    { o1: "Hannibal Lecter: Hello, Clarice", o2: "Good morning", a: "Good morning" },
    { o1: "E.T. phone home", o2: "E.T. home phone", a: "E.T. home phone" },
    { o1: "Chartreuse is red/pink", o2: "Chartreuse is green", a: "Chartreuse is green" },
    { o1: "Funyuns", o2: "Funions", a: "Funyuns" },
    { o1: "Pixy Stix", o2: "Pixie Stix", a: "Pixy Stix" },
    { o1: "White-Out", o2: "Wite-Out", a: "Wite-Out" },
    { o1: "Smokey the Bear", o2: "Smokey Bear", a: "Smokey Bear" },
    { o1: "Clifford the Big Red Dog: Black Nose", o2: "Red Nose", a: "Black Nose" },
    { o1: "George Washington's teeth: Wood", o2: "Ivory/Gold/Human", a: "Ivory/Gold/Human" },
    { o1: "Vader said 'Luke'", o2: "Vader never said 'Luke'", a: "Vader never said 'Luke'" },
    { o1: "Target logo: 2 rings", o2: "1 ring", a: "1 ring" },
    { o1: "Volvo logo: Arrow", o2: "No Arrow", a: "Arrow" },
    { o1: "Ford logo: Curly cue on F", o2: "Straight F", a: "Curly cue on F" },
    { o1: "Mona Lisa: Frown", o2: "Smirk", a: "Smirk" },
    { o1: "Thinker Statue: Fist on forehead", o2: "Fist on chin", a: "Fist on chin" },
    { o1: "Einstein never failed math", o2: "Einstein failed math", a: "Einstein never failed math" },
    { o1: "Napoleon was short", o2: "Napoleon was average height", a: "Napoleon was average height" },
    { o1: "Viking helmets had horns", o2: "No horns", a: "No horns" },
    { o1: "Frankenstein is the monster", o2: "Frankenstein is the doctor", a: "Frankenstein is the doctor" },
    { o1: "Sherlock Holmes said 'Elementary, my dear Watson'", o2: "Never said it together", a: "Never said it together" },
    { o1: "Marie Antoinette said 'Let them eat cake'", o2: "Never said it", a: "Never said it" },
    { o1: "Bats are blind", o2: "Bats can see", a: "Bats can see" },
    { o1: "Goldfish memory 3 seconds", o2: "Memory months long", a: "Memory months long" },
    { o1: "Bulls hate red", o2: "Bulls colorblind", a: "Bulls colorblind" },
    { o1: "Great Wall visible from space", o2: "Not visible", a: "Not visible" },
    { o1: "Chameleons change color for camoflauge", o2: "Change for mood/temp", a: "Change for mood/temp" }
];

const MandelaEffect: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [data, setData] = useState(DEFAULT_DATA);
    const [index, setIndex] = useState(0);
    const [revealed, setRevealed] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(data.map(d => `${d.o1} | ${d.o2} | ${d.a}`).join('\n'));
    const [showHelp, setShowHelp] = useState(false);

    const current = data[index];
    // Randomize display order
    const showO1First = React.useRef(Math.random() > 0.5);

    const next = () => {
        let n = Math.floor(Math.random() * data.length);
        setIndex(n);
        setRevealed(false);
        showO1First.current = Math.random() > 0.5;
    }

    const saveEdit = () => {
        const parsed = editText.split('\n').map(line => {
            const parts = line.split('|');
            return { o1: parts[0]?.trim() || "A", o2: parts[1]?.trim() || "B", a: parts[2]?.trim() || "B" };
        }).filter(x => x.o1 && x.o2);
        setData(parsed);
        setIsEditing(false);
        next();
    }

    return (
        <div className="h-full bg-fuchsia-950 flex flex-col relative overflow-hidden font-sans text-white">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Mandela Effect"
                instructions={`1. Vote: Ask the group to vote Left or Right. "Who thinks it's 'Looney Toons' vs 'Looney Tunes'?"\n\n2. Reveal: Click either button (or Next) to reveal the truth.\n\n3. Discuss: Gasp in shock as your childhood memories are proven wrong.`}
            />
            <div className="p-6 flex justify-between items-center z-10 bg-black/20">
                <button onClick={onBack} className="text-fuchsia-300 hover:text-white flex items-center font-bold text-sm"><ArrowLeft size={16} className="mr-2"/> HOME</button>
                <div className="flex gap-2">
                     <button onClick={() => setShowHelp(true)} className="text-fuchsia-300 hover:text-white"><HelpCircle /></button>
                     <button onClick={() => {setIsEditing(!isEditing); setEditText(data.map(d => `${d.o1} | ${d.o2} | ${d.a}`).join('\n'))}} className="text-fuchsia-300 bg-black/40 px-3 py-1 rounded text-xs uppercase font-bold hover:text-white"><Settings size={14} className="inline mr-1"/> Setup</button>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 z-10">
                {isEditing ? (
                     <div className="bg-white rounded-xl p-6 w-full max-w-2xl h-[60vh] flex flex-col shadow-2xl">
                        <h2 className="text-fuchsia-900 font-bold mb-4 uppercase text-sm">Edit Quiz (Format: Option1 | Option2 | CorrectAnswer)</h2>
                        <textarea value={editText} onChange={e => setEditText(e.target.value)} className="flex-1 border border-fuchsia-200 p-4 rounded text-slate-800 text-sm focus:outline-none focus:border-fuchsia-500 resize-none font-mono"/>
                        <button onClick={saveEdit} className="mt-4 bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-6 py-2 rounded font-bold flex items-center justify-center"><Save size={16} className="mr-2" /> Save</button>
                    </div>
                ) : (
                    <div className="w-full max-w-4xl text-center">
                        <div className="mb-12">
                             <Brain size={64} className="mx-auto text-fuchsia-400 mb-4" />
                             <h2 className="text-3xl font-black uppercase tracking-widest text-fuchsia-200">Which is Real?</h2>
                        </div>

                        <div className="flex flex-col md:flex-row gap-8 mb-12">
                            <button onClick={() => setRevealed(true)} className={`flex-1 p-8 rounded-xl border-4 text-2xl font-bold transition-all ${revealed ? (current.o1 === current.a ? 'border-green-500 bg-green-500/20' : 'border-red-500 opacity-50') : 'border-white/20 hover:bg-white/10'}`}>
                                {showO1First.current ? current.o1 : current.o2}
                            </button>
                            <div className="flex items-center justify-center font-black text-2xl text-fuchsia-600">OR</div>
                            <button onClick={() => setRevealed(true)} className={`flex-1 p-8 rounded-xl border-4 text-2xl font-bold transition-all ${revealed ? (current.o2 === current.a ? 'border-green-500 bg-green-500/20' : 'border-red-500 opacity-50') : 'border-white/20 hover:bg-white/10'}`}>
                                {showO1First.current ? current.o2 : current.o1}
                            </button>
                        </div>

                        {revealed && (
                             <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="mb-8">
                                 <div className="text-green-400 font-black text-xl uppercase tracking-widest mb-2">CORRECT ANSWER</div>
                                 <div className="text-4xl font-bold text-white">{current.a}</div>
                             </motion.div>
                        )}

                        <button onClick={next} className="bg-fuchsia-500 hover:bg-fuchsia-400 text-white px-12 py-4 rounded-full font-bold shadow-lg shadow-fuchsia-900/50 transition-transform hover:scale-105">
                            NEXT PUZZLE
                        </button>
                    </div>
                )}
            </div>
             <div className="absolute bottom-6 left-6 text-white/30 text-xs w-2/3">
                HOW TO PLAY: Ask the room to vote left or right. Click an option (or the Next button) to reveal the truth.
            </div>
        </div>
    );
};

export default MandelaEffect;