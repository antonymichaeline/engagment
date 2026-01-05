import React, { useState } from 'react';
import { ArrowLeft, RefreshCw, MessageSquare, Zap, Globe, AlertTriangle, Settings, Save, HelpCircle, Archive, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpModal from '../components/HelpModal';

export type DeckMode = 'ick' | 'pitch' | 'nhie' | 'translator' | 'capsule' | 'silly';

const ICK_DATA = [
    "Uses 'Reply All' to say 'Thanks!'", "Microwaves fish in the breakroom.", "Says 'Circle back' more than 3 times a meeting.", "Types loud enough to be heard in the next room.", "Leaves 1 second of time on the microwave.",
    "Has an inspirational quote as their email signature.", "Calls everyone 'Rockstars'.", "Schedules 4:30 PM meetings on Fridays.", "Chews gum loudly on Zoom calls.", "Doesn't mute when eating chips.",
    "Says 'Happy Friday' on a Tuesday.", "Uses comic sans in a presentation.", "Asks a question that was just answered.", "Sends an email then IMs 'Did you get my email?'", "Takes calls on speakerphone in an open office.",
    "Says 'Synergy' unironically.", "Refuses to turn on camera but demands others do.", "Leaves empty coffee pot on the burner.", "Steals lunch from the fridge.", "Clips fingernails at their desk.",
    "Hums while working.", "Walks around barefoot.", "Overshares personal life details.", "Uses too many exclamation points!!!", "Signs emails with 'Cheers' but isn't British.",
    "Replys 'K' to a long email.", "Forgets your name after 3 years.", "Mispronounces common words.", "Uses 'literally' incorrectly.", "Always 'playing devil's advocate'.",
    "Sends calendar invites without an agenda.", "Doesn't flush.", "Talks over people constantly.", "Says 'We're a family here'.", "Uses 'Ping me' for everything.",
    "Types in all caps.", "Doesn't refill the printer paper.", "Leaves dishes in the sink soaking for 3 days.", "Borrow pens and chews on them.", "Laughs too hard at the boss's bad jokes.",
    "Says 'It is what it is'.", "Starts every sentence with 'So...'", "Uses 'touch base'.", "Says 'low hanging fruit'.", "Wears too much cologne/perfume.",
    "Bringing a acoustic guitar to work.", "Talking about their crypto portfolio.", "Uses corporate buzzwords in normal conversation.", "Says 'Let's take this offline' then never does.", "Eats smelly hard boiled eggs at desk."
];

const PITCH_DATA = [
    "Product: Smart Toaster. Constraint: It insults you.", "Product: Invisibility Cloak. Constraint: Only works on Tuesdays.", "Product: Self-driving Shoe. Constraint: Max speed 1mph.", "Product: Infinite Battery. Constraint: Weighs 50lbs.", "Product: Teleportation Device. Constraint: Clothes don't teleport.",
    "Product: Universal Translator. Constraint: Translates everything to Sarcasm.", "Product: Flying Car. Constraint: Runs on screaming.", "Product: Time Machine. Constraint: Only goes back 5 minutes.", "Product: Robot Butler. Constraint: It's extremely lazy.", "Product: Mind Reading Hat. Constraint: It shouts your thoughts.",
    "Product: Everlasting Gobstopper. Constraint: Tastes like soap.", "Product: Jetpack. Constraint: Loud as a jet engine always.", "Product: X-Ray Goggles. Constraint: Everything looks like skeletons.", "Product: Hoverboard. Constraint: Only hovers over water.", "Product: Smart Mirror. Constraint: It critiques your outfit harshly.",
    "Product: Self-Cleaning House. Constraint: It throws everything away.", "Product: Instant Pizza. Constraint: Always has pineapples.", "Product: Telepathy Implant. Constraint: You hear everyone's songs stuck in their head.", "Product: Super Strength Potion. Constraint: Lasts 10 seconds.", "Product: Weather Control Device. Constraint: Only makes it rain.",
    "Product: Clone Machine. Constraint: Clones are evil.", "Product: Dream Recorder. Constraint: Adds ads to your dreams.", "Product: Truth Serum. Constraint: You also confess secrets.", "Product: Anti-Gravity Boots. Constraint: Hard to get down.", "Product: Water to Wine Machine. Constraint: Wine is vinegar.",
    "Product: Pet Dragon. Constraint: It's the size of a hamster.", "Product: Lightsaber. Constraint: Battery life 2 mins.", "Product: Magic Carpet. Constraint: Afraid of heights.", "Product: Youth Serum. Constraint: You turn into a baby.", "Product: Money Tree. Constraint: Leaves are pennies.",
    "Product: Teleportation. Constraint: Nausea for 1 hour.", "Product: Night Vision. Constraint: Everything is pink.", "Product: Super Speed. Constraint: Shoes burn off.", "Product: Laser Eyes. Constraint: Can't turn off.", "Product: Gill Implant. Constraint: Can't breathe air.",
    "Product: Wings. Constraint: Chicken wings.", "Product: Force Field. Constraint: Blocks wifi.", "Product: Smart Home. Constraint: Haunted.", "Product: Robot Dog. Constraint: Barks 24/7.", "Product: Hologram Phone. Constraint: Everyone sees your screen.",
    "Product: Instant Hair Growth. Constraint: Grows everywhere.", "Product: Mood Ring. Constraint: Shocks you when angry.", "Product: Silence Bubble. Constraint: You are deaf inside.", "Product: Omni-Tool. Constraint: Weighs 100lbs.", "Product: Self-Tying Shoes. Constraint: Ties too tight.",
    "Product: Nutrient Pill. Constraint: Tastes like dirt.", "Product: Solar Charger. Constraint: Melts in sun.", "Product: 3D Printer. Constraint: Only prints cheese.", "Product: Smart Watch. Constraint: Yells time.", "Product: VR Headset. Constraint: Permanent motion sickness."
];

const NHIE_DATA = [
    "Never have I ever taken a call from the bathroom.", "Never have I ever worn PJ bottoms to a video meeting.", "Never have I ever muted myself to sigh loudly.", "Never have I ever eaten someone else's lunch.", "Never have I ever 'forgotten' an attachment on purpose to buy time.",
    "Never have I ever worked from bed.", "Never have I ever online shopped during a town hall.", "Never have I ever pretended to freeze on a video call.", "Never have I ever slept during a meeting.", "Never have I ever blamed wifi for being late.",
    "Never have I ever used AI to write an email.", "Never have I ever stalked a coworker on social media.", "Never have I ever made up an excuse to leave early.", "Never have I ever drafted a resignation letter when angry.", "Never have I ever cried in the office bathroom.",
    "Never have I ever accidentally 'Reply All'.", "Never have I ever taken office supplies home.", "Never have I ever had a work crush.", "Never have I ever gossiped on Slack.", "Never have I ever turned off camera to eat.",
    "Never have I ever done laundry during work hours.", "Never have I ever watched Netflix while working.", "Never have I ever played video games during a meeting.", "Never have I ever taken a nap at lunch.", "Never have I ever interviewed for another job in the office.",
    "Never have I ever blocked a coworker's number.", "Never have I ever lied about having plans.", "Never have I ever used the phrase 'per my last email'.", "Never have I ever hidden from a boss.", "Never have I ever spilled coffee on a laptop.",
    "Never have I ever faked being sick.", "Never have I ever cooked a full meal during a meeting.", "Never have I ever worked while drunk.", "Never have I ever forgot to mute.", "Never have I ever said 'Let's circle back'.",
    "Never have I ever checked emails on vacation.", "Never have I ever worked on a weekend voluntarily.", "Never have I ever complained about the AC.", "Never have I ever stole a chair from another desk.", "Never have I ever used a standing desk as a sitting desk.",
    "Never have I ever ignored an IM.", "Never have I ever pretended to be busy.", "Never have I ever walked out of a meeting.", "Never have I ever rolled my eyes on camera.", "Never have I ever wore the same shirt two days in a row.",
    "Never have I ever forgot a coworker's name.", "Never have I ever sent an email to the wrong person.", "Never have I ever judged someone's zoom background.", "Never have I ever muted someone else.", "Never have I ever worked in underwear."
];

const TRANS_DATA = [
    "Garbled: 'The early avian captures the earthworm.'\nOriginal: 'The early bird catches the worm.'", 
    "Garbled: 'To act or not to act, that is the inquiry.'\nOriginal: 'To be or not to be, that is the question.'", 
    "Garbled: 'A penny preserved is a penny acquired.'\nOriginal: 'A penny saved is a penny earned.'", 
    "Garbled: 'Actions talk louder than vocals.'\nOriginal: 'Actions speak louder than words.'",
    "Garbled: 'Cry over spilled lactation.'\nOriginal: 'Cry over spilled milk.'",
    "Garbled: 'Execute just it.'\nOriginal: 'Just do it.' (Nike)",
    "Garbled: 'Curiosity assassinated the feline.'\nOriginal: 'Curiosity killed the cat.'",
    "Garbled: 'Keep your companions near, and your adversaries nearer.'\nOriginal: 'Keep your friends close, and your enemies closer.'",
    "Garbled: 'Maybe she is birthed with it. Maybe it is Maybelline.'\nOriginal: 'Maybe she's born with it. Maybe it's Maybelline.'",
    "Garbled: 'You require a larger vessel.'\nOriginal: 'You're gonna need a bigger boat.' (Jaws)",
    "Garbled: 'Here is observing you, child.'\nOriginal: 'Here's looking at you, kid.'",
    "Garbled: 'May the Mass be within you.'\nOriginal: 'May the Force be with you.'",
    "Garbled: 'Houston, we possess a complication.'\nOriginal: 'Houston, we have a problem.'",
    "Garbled: 'Flavor the rainbow.'\nOriginal: 'Taste the rainbow.'",
    "Garbled: 'I am affectionate towards it.'\nOriginal: 'I'm lovin' it.' (McDonalds)"
];

const CAPSULE_DATA = [
    "If we buried a box today to be opened in 2030, what one office item would you put in it?",
    "What is the most '2024' thing about your life right now?",
    "Write a note to yourself 5 years from now.",
    "What song captures the vibe of this team right now?",
    "Predict one thing that will be obsolete in 10 years.",
    "What is a fashion trend you hope dies soon?",
    "What is the best meme of this year so far?",
    "If you could freeze one moment from this year, what would it be?",
    "What piece of technology feels like magic to you?",
    "What is a slang word you think will confuse future generations?"
];

const SILLY_DATA = [
    "STATUES: Everyone type 'Working'. When I yell 'Statue', freeze! Last one moving loses.",
    "FACE DANCE: Dance to the music using ONLY your eyebrows and mouth. No head movement allowed.",
    "TOUCH BLUE: Find something BLUE in your house and touch it to the camera lens. Go!",
    "HAT DAY: You have 30 seconds to put the weirdest thing possible on your head. Best hat wins.",
    "SLOW MOTION RACE: Move your hand from the bottom of the screen to the top as SLOWLY as possible.",
    "AIR HIGH-FIVE: Coordinate with the person in the box next to you to high-five.",
    "ROBOT MODE: For the next 60 seconds, everyone must move and talk like a robot.",
    "THE WAVE: Try to do 'The Wave' across the Zoom grid. It will fail, but it will be funny.",
    "LIP SYNC: Pick a song. Mute your mic. Perform the chorus with maximum passion.",
    "DESK DRUMMER: Use two pens as drumsticks. Play a beat on your desk."
];

const DB_CONFIG: Record<DeckMode, any> = {
    ick: { title: "THE ICK", description: "Professional Icks.", color: "text-lime-400", bg: "bg-lime-950", icon: AlertTriangle, help: "Debate whether these workplace behaviors are dealbreakers or just annoying. Voting is informal (e.g. use Zoom reactions)." },
    pitch: { title: "PITCH IT", description: "Sell the product.", color: "text-blue-400", bg: "bg-blue-950", icon: Zap, help: "A volunteer must act as a salesperson. They have 30 seconds to sell the generated Product while strictly adhering to the Constraint." },
    nhie: { title: "NEVER HAVE I EVER", description: "Workplace Edition.", color: "text-rose-400", bg: "bg-rose-950", icon: MessageSquare, help: "Everyone holds up 5 fingers. If you have done the thing on the card, put a finger down. Last person with fingers up wins." },
    translator: { title: "BAD TRANSLATOR", description: "Guess the quote.", color: "text-orange-400", bg: "bg-orange-950", icon: Globe, help: "Read the Garbled Quote. The team must guess the famous Movie Quote or Slogan it was originally." },
    capsule: { title: "TIME CAPSULE", description: "Future memories.", color: "text-cyan-400", bg: "bg-cyan-950", icon: Archive, help: "Reflect on the present moment. Share your answer to the prompt to lock it into the team's memory." },
    silly: { title: "JUST SILLY", description: "Physical challenges.", color: "text-yellow-400", bg: "bg-yellow-950", icon: Smile, help: "Follow the physical instruction on the card. These are designed to be quick, physical stress relievers." }
}

const ActivityDeck: React.FC<{ mode: DeckMode, onBack: () => void }> = ({ mode, onBack }) => {
    const config = DB_CONFIG[mode];
    
    // Initialize state based on mode
    const getInitialData = () => {
        switch(mode) {
            case 'ick': return ICK_DATA;
            case 'pitch': return PITCH_DATA;
            case 'nhie': return NHIE_DATA;
            case 'translator': return TRANS_DATA;
            case 'capsule': return CAPSULE_DATA;
            case 'silly': return SILLY_DATA;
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
        while(nextIdx === index && data.length > 1) {
            nextIdx = Math.floor(Math.random() * data.length);
        }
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

    const content = data[index];

    return (
        <div className={`h-full ${config.bg} flex flex-col relative overflow-hidden transition-colors duration-500`}>
             <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title={config.title}
                instructions={config.help}
            />
            {/* Header */}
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

            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 z-10">
                {isEditing ? (
                    <div className="bg-white rounded-xl p-6 w-full max-w-2xl h-[60vh] flex flex-col shadow-2xl z-20 text-slate-900">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold uppercase text-sm">Edit Deck (One per line)</h2>
                            <span className="text-xs bg-slate-200 px-2 py-1 rounded">ℹ️ Host: You can paste your own questions here.</span>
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
                                    {content}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <button 
                            onClick={next}
                            className={`mt-12 px-12 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold uppercase tracking-widest backdrop-blur-md transition-all flex items-center gap-3`}
                        >
                            <RefreshCw size={20} /> Next Card
                        </button>
                    </>
                )}
            </div>
            
            {/* BG pattern */}
            <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] pointer-events-none"></div>
        </div>
    );
};

export default ActivityDeck;