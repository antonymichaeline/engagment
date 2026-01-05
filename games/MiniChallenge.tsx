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
        prompts: [
            "Find a photo of a sunset", "Find a meme you saved", "Find a PDF with a boring name", "Find a photo of food", "Find a file older than 5 years",
            "Find a document with 'Final' in the name", "Find a spreadsheet", "Find a photo of a pet", "Find a song file", "Find a video file",
            "Find a zip file", "Find a screenshot", "Find a file size smaller than 1kb", "Find a file size larger than 100mb", "Find a folder with more than 50 items",
            "Find a desktop shortcut you never use", "Find a funny gif", "Find a picture of yourself", "Find a picture of a group", "Find a picture of a landscape",
            "Find a text file", "Find a powerpoint presentation", "Find a word document", "Find a specific email from last year", "Find a calendar invite",
            "Find a zoom background", "Find a specific font", "Find a downloaded application installer", "Find a hidden file", "Find a temporary file",
            "Find a system file", "Find a file starting with 'A'", "Find a file starting with 'Z'", "Find a duplicate file", "Find an empty folder",
            "Find a file modified today", "Find a file created this year", "Find a file with a number in the name", "Find a file with a space in the name", "Find a file with a really long name"
        ],
        timer: 60, help: "Host reads the prompt. Everyone races to find that file/photo on their computer and share their screen.", color: "bg-emerald-900", actionLabel: "Next Hunt"
    },
    'caption': {
        id: 'caption', title: 'Caption This',
        prompts: [
            "https://images.unsplash.com/photo-1541185933-710f509261fc?w=800", "https://images.unsplash.com/photo-1517423568366-eb51fb4a6e25?w=800", "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800",
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800", "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=800", "https://images.unsplash.com/photo-1524593689594-aae2f26b75ab?w=800",
            "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=800", "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800", "https://images.unsplash.com/photo-1516972810927-80185027ca84?w=800",
            "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800", "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=800", "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800",
            "https://images.unsplash.com/photo-1582562124811-c8ed263c9f14?w=800", "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=800", "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=800",
            "https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=800", "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", "https://images.unsplash.com/photo-1529778873920-4da4926a7071?w=800",
            "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=800", "https://images.unsplash.com/photo-1506755855567-92ff770e8d00?w=800", "https://images.unsplash.com/photo-1533518463841-d62e1fc91373?w=800",
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800", "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800", "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=800",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800", "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800", "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800",
            "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=800", "https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=800", "https://images.unsplash.com/photo-1493612276216-9c59019558f7?w=800",
            "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=800", "https://images.unsplash.com/photo-1555685812-4b943f3e99a9?w=800", "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800",
            "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800", "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800", "https://images.unsplash.com/photo-1524253482453-3fed8d2fe63b?w=800", "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800",
            "https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=800", "https://images.unsplash.com/photo-1503023345313-0f021e208933?w=800", "https://images.unsplash.com/photo-1517404215738-15263e9f9178?w=800"
        ],
        timer: 0, help: "Show the image. Teams must type the funniest caption in the chat.", color: "bg-amber-900", actionLabel: "Next Image"
    },
    'slowmo': {
        id: 'slowmo', title: 'Slow Motion Race',
        prompts: [
            "Raise Hand", "Touch Nose", "Drink Water", "High Five", "Wave Hello",
            "Stand Up", "Sit Down", "Clap Once", "Thumbs Up", "Peace Sign",
            "Salute", "Look Left", "Look Right", "Look Up", "Look Down",
            "Smile", "Frown", "Stick out Tongue", "Wink", "Raise Eyebrows",
            "Open Mouth", "Close Eyes", "Nod Yes", "Shake Head No", "Shrug Shoulders",
            "Point at Camera", "Cover Face", "Scratch Head", "Yawn", "Sneeze",
            "Cough", "Laugh", "Cry", "Cheer", "Boo",
            "Touch Ear", "Touch Chin", "Touch Shoulder", "Cross Arms", "Uncross Arms"
        ],
        timer: 30, help: "Perform the action as SLOWLY as possible. The person who finishes last wins.", color: "bg-zinc-900", actionLabel: "Next Race"
    },
    'yoga': {
        id: 'yoga', title: 'Desk Yoga',
        prompts: [
            "Neck Stretch (Left)", "Neck Stretch (Right)", "Shoulder Shrugs", "Wrist Rolls", "Seated Twist (Left)",
            "Seated Twist (Right)", "Reach for the Sky", "Forward Fold", "Eagle Arms", "Cat/Cow (Seated)",
            "Ankle Rolls", "Hip Opener (Seated)", "Chest Opener", "Back Bend", "Side Stretch (Left)",
            "Side Stretch (Right)", "Wrist Flex", "Wrist Extend", "Finger Stretch", "Eye Roll",
            "Deep Breath", "Lion's Breath", "Shoulder Roll Forward", "Shoulder Roll Backward", "Neck Roll",
            "Jaw Release", "Temple Massage", "Ear Massage", "Hand Massage", "Foot Massage",
            "Calf Stretch", "Hamstring Stretch", "Quad Stretch", "Glute Stretch", "Abdominal Stretch",
            "Spinal Twist", "Child's Pose (Seated)", "Mountain Pose (Seated)", "Tree Pose (Seated)", "Corpse Pose (Seated)"
        ],
        timer: 20, help: "Follow the prompt. Hold the stretch gently for 20 seconds. Do not overexert.", color: "bg-teal-900", actionLabel: "Next Stretch"
    },
    'draw': {
        id: 'draw', title: 'Blind Sketch',
        prompts: [
            "Draw a Cat (Eyes Closed)", "Draw a House (Non-dominant hand)", "Draw a Bike (One continuous line)", "Draw a Tree (Upside down paper)", "Draw a Car (Eyes Closed)",
            "Draw a Dog (Non-dominant hand)", "Draw a Flower (One continuous line)", "Draw a Face (Upside down paper)", "Draw a Bird (Eyes Closed)", "Draw a Fish (Non-dominant hand)",
            "Draw a Boat (One continuous line)", "Draw a Plane (Upside down paper)", "Draw a Star (Eyes Closed)", "Draw a Heart (Non-dominant hand)", "Draw a Circle (One continuous line)",
            "Draw a Square (Upside down paper)", "Draw a Triangle (Eyes Closed)", "Draw a Cloud (Non-dominant hand)", "Draw a Sun (One continuous line)", "Draw a Moon (Upside down paper)",
            "Draw a Tree (Eyes Closed)", "Draw a Chair (Non-dominant hand)", "Draw a Table (One continuous line)", "Draw a Lamp (Upside down paper)", "Draw a Phone (Eyes Closed)",
            "Draw a Laptop (Non-dominant hand)", "Draw a Mouse (One continuous line)", "Draw a Keyboard (Upside down paper)", "Draw a Monitor (Eyes Closed)", "Draw a Speaker (Non-dominant hand)",
            "Draw a Headphone (One continuous line)", "Draw a Microphone (Upside down paper)", "Draw a Camera (Eyes Closed)", "Draw a Watch (Non-dominant hand)", "Draw a Ring (One continuous line)",
            "Draw a Necklace (Upside down paper)", "Draw a Bracelet (Eyes Closed)", "Draw a Shoe (Non-dominant hand)", "Draw a Hat (One continuous line)", "Draw a Glove (Upside down paper)"
        ],
        timer: 45, help: "Grab a pen and paper. Follow the weird constraint to draw the item.", color: "bg-purple-900", actionLabel: "Next Sketch"
    },
    'type': {
        id: 'type', title: 'Speed Type',
        prompts: [
            "The quick brown fox jumps over the lazy dog", "Pack my box with five dozen liquor jugs", "Sphinx of black quartz, judge my vow", "Two driven jocks help fax my big quiz", "Five quacking zephyrs jolt my wax bed",
            "A wizard's job is to vex chumps quickly in fog", "Jackdaws love my big sphinx of quartz", "The five boxing wizards jump quickly", "How vexingly quick daft zebras jump", "Bright vixens jump; dozy fowl quack",
            "Quick zephyrs blow, vexing daft Jim", "Mixed-up zombies quickly drive a big taxi", "Big july earthquakes confound zany experimental vow", "Foxy diva Jennifer Lopez wasn't baking my quiche", "Cozy sphinx waves quart jug of bad milk",
            "A very bad quack might jinx zippy fowls", "Few quips galvanized the mock jury box", "Quick wafting zephyrs vex bold Jim", "Space travel is cool", "Programming is fun",
            "React is a JavaScript library", "TypeScript is a superset of JavaScript", "Tailwind CSS is a utility-first CSS framework", "Framer Motion is an animation library", "Vite is a build tool",
            "Node.js is a JavaScript runtime", "Git is a version control system", "GitHub is a code hosting platform", "VS Code is a code editor", "Chrome is a web browser",
            "Firefox is a web browser", "Safari is a web browser", "Edge is a web browser", "Opera is a web browser", "Brave is a web browser",
            "Internet Explorer is dead", "HTML is a markup language", "CSS is a style sheet language", "JavaScript is a programming language", "Python is a programming language"
        ],
        timer: 0, help: "Race to type the sentence into the chat perfectly.", color: "bg-blue-900", actionLabel: "Next Sentence"
    },
    'breath': {
        id: 'breath', title: 'Box Breath',
        prompts: [
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4",
            "Inhale... 1, 2, 3, 4", "Hold... 1, 2, 3, 4", "Exhale... 1, 2, 3, 4", "Rest... 1, 2, 3, 4"
        ],
        timer: 4, help: "Follow the rhythm for collective calm.", color: "bg-sky-900", actionLabel: "Next Cycle"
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
        } else if (timeLeft === 0 && defaultConfig.timer > 0) {
            setIsActive(false);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, defaultConfig.timer]);

    const next = () => {
        let n = Math.floor(Math.random() * prompts.length);
        if(mode === 'breath') n = (index + 1) % prompts.length; // Sequential for breathing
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
                                    {current}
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