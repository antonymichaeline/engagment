import React, { useState } from 'react';
import { ArrowLeft, RefreshCw, Star, Settings, Save, Eye, EyeOff, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import HelpModal from '../components/HelpModal';

const DEFAULT_REVIEWS = [
    {q: "It doesn't work. I put it in the water and it just got wet. No bubbles.", a: "A Toaster (User Error)"},
    {q: "Too loud. Scared my cat. Now she lives under the sofa.", a: "Vacuum Cleaner"},
    {q: "Tastes like chemicals and burning. Do not eat.", a: "Scented Candle"},
    {q: "I thought this was a laptop. It is just a sticker.", a: "Laptop Decal"},
    {q: "Instructions unclear. Now I am divorced.", a: "IKEA Furniture"},
    {q: "Too spicy.", a: "Plain Donut"},
    {q: "It's just a box of air.", a: "Potato Chips"},
    {q: "My grandson said this was 'drip'. It is a shirt. It is dry.", a: "Streetwear T-Shirt"},
    {q: "I asked it to open the pod bay doors and it laughed at me.", a: "Amazon Alexa"},
    {q: "Too much water.", a: "Bottled Water"},
    {q: "Arrived melted. It is soup now.", a: "Chocolate Bar"},
    {q: "This game ruined my family game night. We are not speaking.", a: "Monopoly"},
    {q: "Smells like a wet dog.", a: "Musk Perfume"},
    {q: "It's smaller than I expected. Can't fit my foot in it.", a: "Dollhouse Shoes"},
    {q: "Why is it blue? I ordered red.", a: "Blue Pen"},
    {q: "Does not fly.", a: "Drone (Battery not included)"},
    {q: "Very sticky. Hard to wash off.", a: "Super Glue"},
    {q: "My dog ate it in 5 seconds.", a: "Indestructible Dog Toy"},
    {q: "Too many pages.", a: "Dictionary"},
    {q: "It just spins.", a: "Fidget Spinner"},
    {q: "Made my hair greasy.", a: "Olive Oil (Cooking)"},
    {q: "Looks real but tastes like plastic.", a: "Artificial Fruit"},
    {q: "Too cold.", a: "Ice Cream"},
    {q: "Sharp.", a: "Knives"},
    {q: "It holds water well.", a: "Bucket"},
    {q: "Not compatible with my cassette player.", a: "iPhone"},
    {q: "Got lost in the mail.", a: "Invisibility Cloak (Joke Item)"},
    {q: "Too sweet.", a: "Sugar"},
    {q: "It broke when I threw it at the wall.", a: "Remote Control"},
    {q: "Too bright.", a: "Flashlight"},
    {q: "Too heavy.", a: "Dumbbells"},
    {q: "It disappeared.", a: "Magician Service"},
    {q: "Gave me a headache.", a: "Math Textbook"},
    {q: "My cat ignores it.", a: "Expensive Cat Tree"},
    {q: "Too many pieces.", a: "Lego Set"},
    {q: "It's literally dirt.", a: "Potting Soil"},
    {q: "Too noisy.", a: "Drum Set"},
    {q: "It's just a rock.", a: "Pet Rock"},
    {q: "Too windy.", a: "Fan"},
    {q: "Got wet in the rain.", a: "Paper Umbrella"},
    {q: "Too hard.", a: "Diamond"},
    {q: "Doesn't work in the dark.", a: "Solar Calculator"},
    {q: "Too sour.", a: "Lemon"},
    {q: "It bit me.", a: "Hamster"},
    {q: "Too bouncy.", a: "Bouncy Ball"},
    {q: "Too slippery.", a: "Soap"},
    {q: "Too hot.", a: "Hot Sauce"},
    {q: "Too flat.", a: "Paper"},
    {q: "Too round.", a: "Ball"},
    {q: "Too slow.", a: "Turtle"}
];

const ReviewRot: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
    const [index, setIndex] = useState(0);
    const [revealed, setRevealed] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(reviews.map(r => `${r.q} | ${r.a}`).join('\n'));
    const [showHelp, setShowHelp] = useState(false);

    const next = () => {
        let n = Math.floor(Math.random() * reviews.length);
        setIndex(n);
        setRevealed(false);
    }

    const saveEdit = () => {
        const parsed = editText.split('\n').map(line => {
            const parts = line.split('|');
            return { q: parts[0]?.trim() || "Empty", a: parts[1]?.trim() || "Unknown" };
        }).filter(r => r.q.length > 0);
        setReviews(parsed);
        setIsEditing(false);
        next();
    }

    const current = reviews[index];

    return (
        <div className="h-full bg-red-950 flex flex-col relative overflow-hidden">
             <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Review Rot"
                instructions={`1. Read: Read the 1-star review on the card aloud.\n\n2. Guess: The team must guess what product the reviewer is complaining about. (e.g., 'It tastes like burning' -> 'Scented Candle')\n\n3. Reveal: Click 'Reveal' to show the answer.`}
            />
             <div className="p-6 flex justify-between items-center z-10 bg-black/20">
                <button onClick={onBack} className="text-red-300 hover:text-white flex items-center font-bold text-sm"><ArrowLeft size={16} className="mr-2"/> HOME</button>
                <div className="flex gap-2">
                     <button onClick={() => setShowHelp(true)} className="text-red-300 hover:text-white"><HelpCircle /></button>
                     <button onClick={() => {setIsEditing(!isEditing); setEditText(reviews.map(r => `${r.q} | ${r.a}`).join('\n'))}} className="text-red-300 bg-black/40 px-3 py-1 rounded text-xs uppercase font-bold hover:text-white"><Settings size={14} className="inline mr-1"/> Setup</button>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 z-10">
                {isEditing ? (
                     <div className="bg-white rounded-xl p-6 w-full max-w-2xl h-[60vh] flex flex-col shadow-2xl">
                        <h2 className="text-red-900 font-bold mb-4 uppercase text-sm">Edit Reviews (Format: Review | Product)</h2>
                        <textarea value={editText} onChange={e => setEditText(e.target.value)} className="flex-1 border border-red-200 p-4 rounded text-slate-800 text-sm focus:outline-none focus:border-red-500 resize-none font-mono"/>
                        <button onClick={saveEdit} className="mt-4 bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded font-bold flex items-center justify-center"><Save size={16} className="mr-2" /> Save</button>
                    </div>
                ) : (
                    <div className="w-full max-w-2xl">
                        <motion.div 
                            key={index}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white text-slate-900 p-8 rounded-lg shadow-2xl relative mb-8"
                        >
                            <div className="flex text-yellow-400 mb-4 gap-1">
                                <Star fill="currentColor" /> <Star className="text-slate-300" /> <Star className="text-slate-300" /> <Star className="text-slate-300" /> <Star className="text-slate-300" />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold italic mb-4">"{current.q}"</h2>
                            <div className="text-slate-400 text-sm font-mono uppercase">Verified Purchase</div>
                        </motion.div>

                        <div className="h-24 bg-black/30 rounded-lg flex items-center justify-center mb-8 border border-white/10">
                            {revealed ? (
                                <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="text-2xl font-bold text-white uppercase tracking-widest text-center px-4">
                                    {current.a}
                                </motion.div>
                            ) : (
                                <div className="text-red-200/50 uppercase tracking-widest text-sm font-bold">Press Reveal to see product</div>
                            )}
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => setRevealed(!revealed)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded font-bold uppercase tracking-widest flex items-center justify-center">
                                {revealed ? <EyeOff className="mr-2"/> : <Eye className="mr-2"/>} {revealed ? 'Hide' : 'Reveal'}
                            </button>
                            <button onClick={next} className="flex-1 bg-red-600 hover:bg-red-500 text-white py-4 rounded font-bold uppercase tracking-widest flex items-center justify-center">
                                <RefreshCw className="mr-2"/> Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
            <div className="absolute bottom-6 left-6 text-white/30 text-xs w-2/3">
                HOW TO PLAY: The Host reads the 1-star review. The team shouts out guesses for what product it is. Reveal the answer to see who got closest.
            </div>
        </div>
    );
};

export default ReviewRot;