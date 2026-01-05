import React, { useState } from 'react';
import { ArrowLeft, RefreshCw, MessageCircle, Settings, Save, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpModal from '../components/HelpModal';

const DEFAULT_QUESTIONS = [
    "If you could have dinner with any historical figure, who would it be?", "What is the most unusual food you've ever eaten?", "Two Truths and a Lie: Go!", "If you could teleport anywhere right now, where would you go?", "What was your first job?",
    "What is a skill you'd love to learn?", "What is your favorite movie quote?", "If you were a vegetable, what would you be?", "Show us the oldest item on your desk.", "What is your go-to karaoke song?",
    "If you had to teach a class on one thing, what would it be?", "What's the best piece of advice you've ever received?", "Coffee or Tea? Defend your choice.", "What is your favorite season and why?", "If you won the lottery, what's the first thing you'd buy?",
    "What's the last book you read?", "Do you have any hidden talents?", "What's your favorite holiday tradition?", "If you could only eat one meal for the rest of your life, what would it be?", "What's the funniest thing that has happened to you recently?",
    "Are you a morning person or a night owl?", "What's your favorite board game?", "If you could be any animal, what would you be?", "What's a movie you can watch over and over again?", "What's the most adventurous thing you've ever done?",
    "Do you collect anything?", "What's your favorite smell?", "If you could time travel, would you go to the past or the future?", "What's your favorite dessert?", "Who is your favorite fictional character?",
    "What's the most interesting place you've visited?", "If you could learn any language instantly, what would it be?", "Do you prefer the beach or the mountains?", "What's your favorite way to relax?", "What's a goal you are currently working on?",
    "What is your spirit animal?", "If you could trade lives with anyone for a day, who would it be?", "What is your favorite childhood memory?", "What is the best gift you have ever received?", "Do you believe in aliens?",
    "What is your favorite app on your phone?", "If you could have any superpower, what would it be?", "What is your favorite quote?", "What is something you are looking forward to?", "Do you prefer cats or dogs?",
    "What is your favorite type of music?", "If you could meet your future self, what would you ask?", "What is your dream car?", "What is your favorite way to exercise?", "What is the best concert you've ever been to?"
];

const IceBreaker: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [questions, setQuestions] = useState(DEFAULT_QUESTIONS);
    const [currentQ, setCurrentQ] = useState(questions[0]);
    const [key, setKey] = useState(0);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(questions.join('\n'));
    const [showHelp, setShowHelp] = useState(false);

    const next = () => {
        const remaining = questions.filter(q => q !== currentQ);
        const nextQ = remaining[Math.floor(Math.random() * remaining.length)];
        setCurrentQ(nextQ);
        setKey(prev => prev + 1);
    };

    const saveEdit = () => {
        const newQs = editText.split('\n').filter(q => q.trim().length > 0);
        if(newQs.length < 1) return alert("Must have at least one question.");
        setQuestions(newQs);
        setCurrentQ(newQs[0]);
        setIsEditing(false);
    };

    return (
        <div className="h-full bg-gradient-to-br from-indigo-950 to-purple-950 flex flex-col relative overflow-hidden">
             <HelpModal 
                isOpen={showHelp} 
                onClose={() => setShowHelp(false)}
                title="Icebreaker"
                instructions={`1. Display: Read the question shown on screen aloud to the group.\n\n2. Answer: Pick a random person to answer first.\n\n3. Pass it on: That person picks the next person to answer.\n\n4. Next: Click 'Next Question' when you want to switch topics.`}
            />
            <div className="p-6 flex justify-between items-center z-10">
                <button onClick={onBack} className="text-indigo-300 hover:text-white flex items-center font-bold text-sm"><ArrowLeft size={16} className="mr-2"/> HOME</button>
                <div className="flex gap-2">
                     <button onClick={() => setShowHelp(true)} className="text-indigo-300 hover:text-white mr-2"><HelpCircle /></button>
                    <button onClick={() => { setIsEditing(!isEditing); setEditText(questions.join('\n')); }} className="text-indigo-300 hover:text-white flex items-center font-bold text-xs uppercase tracking-widest bg-white/10 px-3 py-2 rounded">
                         <Settings size={14} className="mr-2" /> {isEditing ? 'Cancel Edit' : 'Edit Deck'}
                    </button>
                </div>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center p-8 relative z-10">
                {isEditing ? (
                    <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="bg-white rounded-xl p-6 w-full max-w-2xl h-[60vh] flex flex-col shadow-2xl">
                        <h2 className="text-indigo-900 font-bold mb-4 uppercase text-sm">Edit Question Deck</h2>
                        <textarea 
                            value={editText} 
                            onChange={(e) => setEditText(e.target.value)} 
                            className="flex-1 border border-indigo-200 p-4 rounded text-slate-800 text-sm focus:outline-none focus:border-indigo-500 resize-none font-mono"
                            placeholder="Enter questions, one per line..."
                        />
                        <div className="mt-4 flex justify-end">
                            <button onClick={saveEdit} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded font-bold flex items-center">
                                <Save size={16} className="mr-2" /> Save Changes
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <>
                        <AnimatePresence mode="wait">
                            <motion.div 
                                key={key}
                                initial={{ rotateY: 90, opacity: 0 }}
                                animate={{ rotateY: 0, opacity: 1 }}
                                exit={{ rotateY: -90, opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="w-full max-w-2xl bg-white aspect-[3/2] rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center p-12 text-center relative"
                            >
                                <div className="absolute top-8 left-8 text-indigo-100">
                                    <MessageCircle size={64} />
                                </div>
                                <h2 className="text-indigo-500 font-bold tracking-widest text-sm mb-6 uppercase">Icebreaker Topic</h2>
                                <p className="text-3xl md:text-5xl font-bold text-slate-800 leading-tight">
                                    "{currentQ}"
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        <button onClick={next} className="mt-12 bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-4 rounded-full font-bold shadow-lg flex items-center transition-transform hover:scale-105 active:scale-95">
                            <RefreshCw className="mr-2" /> Next Question
                        </button>
                    </>
                )}
            </div>
            {/* Modal for How to Play */}
            <div className="absolute bottom-6 left-6 text-white/30 text-xs">
                HOW TO PLAY: Read the question aloud. Pick a random person to answer first, then pass it on.
            </div>
        </div>
    );
};

export default IceBreaker;