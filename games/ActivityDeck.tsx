import React, { useState } from 'react';
import { ArrowLeft, RefreshCw, MessageSquare, Zap, Globe, AlertTriangle, Settings, Save, HelpCircle, Archive, Smile, Image as ImageIcon, Users, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpModal from '../components/HelpModal';

export type DeckMode = 'ick' | 'pitch' | 'nhie' | 'translator' | 'capsule' | 'silly' | 'gif' | 'debate' | 'common';

const ICK_DATA = [
    "Uses 'Reply All' to say 'Thanks!'", "Microwaves fish in the breakroom.", "Says 'Circle back' more than 3 times a meeting.", "Types loud enough to be heard in the next room.", "Leaves 1 second of time on the microwave.",
    "Has an inspirational quote as their email signature.", "Calls everyone 'Rockstars'.", "Schedules 4:30 PM meetings on Fridays.", "Chews gum loudly on Zoom calls.", "Doesn't mute when eating chips.",
    "Says 'Happy Friday' on a Tuesday.", "Uses comic sans in a presentation.", "Asks a question that was just answered.", "Sends an email then IMs 'Did you get my email?'", "Takes calls on speakerphone in an open office."
];

const PITCH_DATA = [
    "Product: Smart Toaster. Constraint: It insults you.", "Product: Invisibility Cloak. Constraint: Only works on Tuesdays.", "Product: Self-driving Shoe. Constraint: Max speed 1mph.", "Product: Infinite Battery. Constraint: Weighs 50lbs.", "Product: Teleportation Device. Constraint: Clothes don't teleport.",
    "Product: Universal Translator. Constraint: Translates everything to Sarcasm.", "Product: Flying Car. Constraint: Runs on screaming.", "Product: Time Machine. Constraint: Only goes back 5 minutes.", "Product: Robot Butler. Constraint: It's extremely lazy.", "Product: Mind Reading Hat. Constraint: It shouts your thoughts."
];

const NHIE_DATA = [
    "Never have I ever taken a call from the bathroom.", "Never have I ever worn PJ bottoms to a video meeting.", "Never have I ever muted myself to sigh loudly.", "Never have I ever eaten someone else's lunch.", "Never have I ever 'forgotten' an attachment on purpose to buy time.",
    "Never have I ever worked from bed.", "Never have I ever online shopped during a town hall.", "Never have I ever pretended to freeze on a video call.", "Never have I ever slept during a meeting.", "Never have I ever blamed wifi for being late."
];

const TRANS_DATA = [
    "Garbled: 'The early avian captures the earthworm.'\nOriginal: 'The early bird catches the worm.'", 
    "Garbled: 'To act or not to act, that is the inquiry.'\nOriginal: 'To be or not to be, that is the question.'", 
    "Garbled: 'A penny preserved is a penny acquired.'\nOriginal: 'A penny saved is a penny earned.'", 
    "Garbled: 'Actions talk louder than vocals.'\nOriginal: 'Actions speak louder than words.'",
    "Garbled: 'Cry over spilled lactation.'\nOriginal: 'Cry over spilled milk.'"
];

const CAPSULE_DATA = [
    "If we buried a box today to be opened in 2030, what one office item would you put in it?",
    "What is the most '2024' thing about your life right now?",
    "Write a note to yourself 5 years from now.",
    "What song captures the vibe of this team right now?",
    "Predict one thing that will be obsolete in 10 years."
];

const SILLY_DATA = [
    "STATUES: Everyone type 'Working'. When I yell 'Statue', freeze! Last one moving loses.",
    "FACE DANCE: Dance to the music using ONLY your eyebrows and mouth. No head movement allowed.",
    "TOUCH BLUE: Find something BLUE in your house and touch it to the camera lens. Go!",
    "HAT DAY: You have 30 seconds to put the weirdest thing possible on your head. Best hat wins.",
    "SLOW MOTION RACE: Move your hand from the bottom of the screen to the top as SLOWLY as possible."
];

const GIF_DATA = [
    "Monday Morning Mood", "When the WiFi dies", "Friday at 4:59 PM", "When you get called on but weren't listening", "My face when I see 'Reply All'",
    "The feeling of a clean inbox", "Me trying to explain what I do for a living", "When the coffee kicks in", "Walking into a surprise party", "My brain during a long meeting"
];

const DEBATE_DATA = [
    "Pineapple on Pizza: Yes or No?", "Is a Hot Dog a Sandwich?", "Toilet Paper: Over or Under?", "Coffee vs Tea", "Summer vs Winter",
    "Cats vs Dogs", "Should we work 4 days a week?", "Is Cereal a Soup?", "Texting vs Calling", "Best way to eat an Oreo"
];

const COMMON_DATA = [
    "Find 3 people who have the same favorite color.", "Find someone born in the same month as you.", "Who else prefers savory over sweet?", 
    "Find the person who lives closest to you.", "Who else has never seen Star Wars?", "Find your 'Coffee Twin' (Same order)."
];

const DB_CONFIG: Record<DeckMode, any> = {
    ick: { title: "THE ICK", description: "Professional Icks.", color: "text-lime-400", bg: "bg-lime-950", icon: AlertTriangle, help: "Debate whether these workplace behaviors are dealbreakers or just annoying." },
    pitch: { title: "PITCH IT", description: "Sell the product.", color: "text-blue-400", bg: "bg-blue-950", icon: Zap, help: "A volunteer has 30 seconds to sell the generated Product while adhering to the Constraint." },
    nhie: { title: "NEVER HAVE I EVER", description: "Workplace Edition.", color: "text-rose-400", bg: "bg-rose-950", icon: MessageSquare, help: "Everyone holds up 5 fingers. If you have done the thing on the card, put a finger down." },
    translator: { title: "BAD TRANSLATOR", description: "Guess the quote.", color: "text-orange-400", bg: "bg-orange-950", icon: Globe, help: "Read the Garbled Quote. The team must guess the original famous Movie Quote or Slogan." },
    capsule: { title: "TIME CAPSULE", description: "Future memories.", color: "text-cyan-400", bg: "bg-cyan-950", icon: Archive, help: "Reflect on the present moment. Share your answer to lock it into the team's memory." },
    silly: { title: "JUST SILLY", description: "Physical challenges.", color: "text-yellow-400", bg: "bg-yellow-950", icon: Smile, help: "Follow the physical instruction on the card. Quick stress relievers." },
    gif: { title: "GIF BATTLE", description: "Meme contest.", color: "text-purple-400", bg: "bg-purple-950", icon: ImageIcon, help: "Show the prompt. Everyone finds a GIF that matches it and posts it in the chat. Best GIF wins." },
    debate: { title: "DEBATE CLUB", description: "Low stakes arguments.", color: "text-red-400", bg: "bg-red-950", icon: MessageCircle, help: "Divide room into Pro and Con. They must argue their side of this silly topic." },
    common: { title: "COMMON GROUND", description: "Find connections.", color: "text-teal-400", bg: "bg-teal-950", icon: Users, help: "Read the prompt. The team must talk to find who matches the criteria." }
}

const ActivityDeck: React.FC<{ mode: DeckMode, onBack: () => void }> = ({ mode, onBack }) => {
    const config = DB_CONFIG[mode];
    
    const getInitialData = () => {
        switch(mode) {
            case 'ick': return ICK_DATA;
            case 'pitch': return PITCH_DATA;
            case 'nhie': return NHIE_DATA;
            case 'translator': return TRANS_DATA;
            case 'capsule': return CAPSULE_DATA;
            case 'silly': return SILLY_DATA;
            case 'gif': return GIF_DATA;
            case 'debate': return DEBATE_DATA;
            case 'common': return COMMON_DATA;
            default: return [];
        }
    }

    const [data, setData] = useState<string[]>(getInitialData());
    const [index, setIndex] = useState(0);
    const [key, setKey] = useState(0);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(data.join('\n'));
    const [showHelp, setShowHelp] = useState(false);

    const next = () => {
        let nextIdx = Math.floor(Math.random() * data.length);
        while(nextIdx === index && data.length > 1) nextIdx = Math.floor(Math.random() * data.length);
        setIndex(nextIdx);
        setKey(p => p + 1);
    };

    const saveEdit = () => {
        const newD = editText.split('\n').filter(l => l.trim().length > 0);
        if (newD.length < 1) return alert("Empty deck");
        setData(newD);
        setIndex(0);
        setIsEditing(false);
    }

    return (
        <div className={`h-full ${config.bg} flex flex-col relative overflow-hidden transition-colors duration-500`}>
             <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title={config.title} instructions={config.help} />
            <div className="p-6 flex justify-between items-center z-10">
                <button onClick={onBack} className={`${config.color} hover:text-white flex items-center font-bold text-sm uppercase tracking-widest`}>
                    <ArrowLeft size={16} className="mr-2"/> Back
                </button>
                <div className={`flex items-center gap-4 ${config.color}`}>
                     <button onClick={() => setShowHelp(true)} className="hover:text-white"><HelpCircle /></button>
                     <button onClick={() => {setIsEditing(!isEditing); setEditText(data.join('\n'))}} className="bg-black/20 hover:bg-black/40 px-3 py-1 rounded text-xs uppercase font-bold flex items-center"><Settings size={14} className="mr-1"/> Setup</button>
                    <div className="flex items-center gap-2">
                        <config.icon />
                        <span className="font-black tracking-widest text-xl">{config.title}</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 z-10">
                {isEditing ? (
                    <div className="bg-white rounded-xl p-6 w-full max-w-2xl h-[60vh] flex flex-col shadow-2xl z-20 text-slate-900">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold uppercase text-sm">Edit Deck (One per line)</h2>
                        </div>
                        <textarea value={editText} onChange={e => setEditText(e.target.value)} className="flex-1 border border-slate-200 p-4 rounded text-slate-800 text-sm focus:outline-none resize-none font-mono"/>
                        <button onClick={saveEdit} className="mt-4 bg-slate-900 hover:bg-slate-700 text-white px-6 py-2 rounded font-bold flex items-center justify-center"><Save size={16} className="mr-2" /> Save</button>
                    </div>
                ) : (
                    <>
                        <AnimatePresence mode='wait'>
                            <motion.div 
                                key={key}
                                initial={{ opacity: 0, y: 50, rotate: -2 }}
                                animate={{ opacity: 1, y: 0, rotate: 0 }}
                                exit={{ opacity: 0, y: -50, rotate: 2 }}
                                className="bg-white text-slate-900 w-full max-w-2xl aspect-[16/9] rounded-2xl shadow-2xl flex flex-col items-center justify-center p-12 text-center relative"
                            >
                                <div className={`absolute top-0 w-32 h-2 ${config.bg.replace('bg-', 'bg-')}/20 rounded-b-full`}></div>
                                <div className="text-3xl md:text-4xl font-black leading-tight tracking-tight whitespace-pre-wrap">
                                    {data[index]}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                        <button onClick={next} className={`mt-12 px-12 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold uppercase tracking-widest backdrop-blur-md transition-all flex items-center gap-3`}>
                            <RefreshCw size={20} /> Next Card
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default ActivityDeck;