import React, { useState, useEffect } from 'react';
import { ArrowLeft, Megaphone, Settings, Save, Play, Square, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import HelpModal from '../components/HelpModal';

const DEFAULT_TOPICS = [
    "Why Hot Dogs are Tacos", "The Benefits of Living on Mars", "Why Comic Sans is the Best Font", "Explain Bitcoin to a 5-year-old", "Defend the Villain of the last movie you saw",
    "How to survive a Zombie Apocalypse in this office", "Why Pineapple belongs on Pizza", "Convince us to buy your dirty socks", "The secret life of the Office Printer", "Why Cats are actually aliens",
    "How to eat a banana properly", "Why Mondays are the best day", "The benefits of not showering", "Why cartoons are better than real life", "Explain the internet to a caveman",
    "Why you should be President", "The pros of being 2 feet tall", "Why gravity is a myth", "How to cook water", "Why socks with sandals is fashion",
    "The plot of a movie you've never seen", "Why traffic jams are fun", "How to catch a ghost", "Why sleep is for the weak", "The best way to peel an orange",
    "Why bugs are cute", "How to fight a kangaroo", "Why winter is better than summer", "The meaning of life is cheese", "Why dinosaurs still exist",
    "How to train a dragon", "Why toilet paper orientation matters", "The worst superpower to have", "Why cereal is a soup", "How to be invisible",
    "Why clowns are misunderstood", "The best smell in the world", "Why pigeons are government spies", "How to build a house out of jelly", "Why you should live in a tree",
    "The benefits of being bald", "Why math is dangerous", "How to speak whale", "Why the moon is made of BBQ spare ribs", "The correct way to tie shoes",
    "Why video games make you smarter", "How to sell ice to an eskimo", "Why fast food is healthy", "The secret to eternal youth", "Why silence is loud"
];

const TopicTerror: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [topics, setTopics] = useState(DEFAULT_TOPICS);
    const [currentTopic, setCurrentTopic] = useState("PRESS START");
    const [timeLeft, setTimeLeft] = useState(60);
    const [isActive, setIsActive] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(topics.join('\n'));
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        let interval: any = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(t => t - 1);
            }, 1000);
        } else if (timeLeft <= 0) {
            clearInterval(interval);
            setIsActive(false);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const start = () => {
        const t = topics[Math.floor(Math.random() * topics.length)];
        setCurrentTopic(t);
        setTimeLeft(60);
        setIsActive(true);
    };

    const stop = () => setIsActive(false);

    const saveEdit = () => {
        const newT = editText.split('\n').filter(t => t.trim().length > 0);
        if(newT.length < 1) return alert("Need topics");
        setTopics(newT);
        setIsEditing(false);
    }

    return (
        <div className="h-full bg-yellow-500 text-black flex flex-col relative overflow-hidden font-mono">
            <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Topic Terror"
                instructions={`1. Start: A volunteer unmutes themselves.\n\n2. Play: Click Play. A random topic (e.g., 'Why Hot Dogs are Tacos') appears and a 60-second timer starts.\n\n3. Speak: The volunteer must talk about that topic non-stop until the timer hits zero. No stuttering, no pausing!`}
            />
            <div className="p-6 flex justify-between items-center z-10">
                <button onClick={onBack} className="text-black/50 hover:text-black flex items-center font-bold text-sm"><ArrowLeft size={16} className="mr-2"/> HOME</button>
                <div className="flex gap-2">
                     <button onClick={() => setShowHelp(true)} className="text-black/50 hover:text-black"><HelpCircle /></button>
                     <button onClick={() => {setIsEditing(!isEditing); setEditText(topics.join('\n'))}} className="text-black/50 hover:text-black border border-black/20 px-3 py-1 rounded text-xs uppercase font-bold"><Settings size={14} className="inline mr-1"/> Setup</button>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 z-10 text-center">
                 {isEditing ? (
                     <div className="bg-white rounded-xl p-6 w-full max-w-2xl h-[60vh] flex flex-col shadow-2xl text-left">
                        <h2 className="text-black font-bold mb-4 uppercase text-sm">Edit Topics (One per line)</h2>
                        <textarea value={editText} onChange={e => setEditText(e.target.value)} className="flex-1 border border-black/20 p-4 rounded text-slate-800 text-sm focus:outline-none resize-none font-mono"/>
                        <button onClick={saveEdit} className="mt-4 bg-black text-white hover:bg-gray-800 px-6 py-2 rounded font-bold flex items-center justify-center"><Save size={16} className="mr-2" /> Save</button>
                    </div>
                ) : (
                    <>
                        <div className="text-xs font-bold uppercase tracking-[0.5em] mb-8">Current Topic</div>
                        <div className="text-4xl md:text-6xl font-black leading-tight mb-12 max-w-4xl break-words">
                            "{currentTopic}"
                        </div>
                        <div className="text-[8rem] font-bold leading-none mb-12 tabular-nums">
                            {timeLeft}
                        </div>
                        
                        {!isActive ? (
                             <button onClick={start} className="bg-black text-yellow-500 w-24 h-24 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl">
                                <Play size={40} fill="currentColor" />
                            </button>
                        ) : (
                             <button onClick={stop} className="bg-black text-red-500 w-24 h-24 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl">
                                <Square size={40} fill="currentColor" />
                            </button>
                        )}
                    </>
                )}
            </div>
             <div className="absolute bottom-6 left-6 text-black/40 text-xs w-2/3">
                HOW TO PLAY: A volunteer must speak about the generated topic for 60 seconds without stopping, stuttering, or making sense.
            </div>
        </div>
    );
};

export default TopicTerror;