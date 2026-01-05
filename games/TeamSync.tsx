import React, { useState, useEffect } from 'react';
import { ArrowLeft, HelpCircle, Sliders, Activity, Vote, AlignLeft, RefreshCw } from 'lucide-react';
import HelpModal from '../components/HelpModal';
import confetti from 'canvas-confetti';

type Mode = 'polarity' | 'pulse' | 'values' | 'scramble';

const CONFIG: Record<Mode, {title: string, help: string, icon: any}> = {
    polarity: { title: "Polarity Slider", help: "Visualizes diversity of thought. Read two opposites (e.g. 'Morning Person' vs 'Night Owl') and ask the team to annotate where they sit on the line.", icon: Sliders },
    pulse: { title: "Team Pulse", help: "A Zen game. Everyone tries to click the button at the EXACT same time without talking. Watch the ripple effect.", icon: Activity },
    values: { title: "Values Vote", help: "Show a scenario. The team votes on which Company Value applies best.", icon: Vote },
    scramble: { title: "Mission Scramble", help: "Unscramble the sentence by clicking the words in the correct order. A fun way to reinforce team goals.", icon: AlignLeft }
};

const SCRAMBLE_SENTENCES = [
    "Innovation distinguishes between a leader and a follower",
    "Teamwork makes the dream work",
    "Success is not final failure is not fatal",
    "Quality means doing it right when no one is looking",
    "Alone we can do so little together we can do so much",
    "Creativity is intelligence having fun",
    "The best way to predict the future is to create it",
    "Great things in business are never done by one person",
    "Growth is never by mere chance it is the result of forces working together",
    "Talent wins games but teamwork and intelligence win championships",
    "If everyone is moving forward together then success takes care of itself",
    "Coming together is a beginning keeping together is progress working together is success",
    "None of us is as smart as all of us",
    "Hard work beats talent when talent does not work hard",
    "Satisfaction lies in the effort not in the attainment",
    "Do not find fault find a remedy",
    "In the middle of difficulty lies opportunity",
    "It always seems impossible until it is done",
    "Believe you can and you are halfway there",
    "The only way to do great work is to love what you do",
    "Action is the foundational key to all success",
    "Well done is better than well said",
    "Opportunities do not happen you create them",
    "Do not count the days make the days count",
    "Small deeds done are better than great deeds planned",
    "Energy and persistence conquer all things",
    "Failure is the condiment that gives success its flavor",
    "Make each day your masterpiece",
    "To improve is to change to be perfect is to change often",
    "Simplicity is the ultimate sophistication",
    "The secret of getting ahead is getting started",
    "Try to be a rainbow in someones cloud",
    "Leadership is the capacity to translate vision into reality",
    "Your most unhappy customers are your greatest source of learning",
    "Technology is best when it brings people together",
    "We rise by lifting others",
    "Resilience is the capacity to recover quickly from difficulties",
    "Integrity is doing the right thing even when no one is watching",
    "Collaboration allows us to know more than we are capable of knowing by ourselves",
    "Empower every person and every organization on the planet to achieve more",
    "Feedback is the breakfast of champions",
    "Stay hungry stay foolish",
    "Move fast and break things",
    "Culture eats strategy for breakfast",
    "Work hard be kind and amazing things will happen"
];

const TeamSync: React.FC<{ mode: Mode, onBack: () => void }> = ({ mode, onBack }) => {
    const config = CONFIG[mode];
    const [showHelp, setShowHelp] = useState(true);
    
    // Polarity State
    const [leftLabel, setLeftLabel] = useState("Morning Person");
    const [rightLabel, setRightLabel] = useState("Night Owl");
    const [val, setVal] = useState(50);

    // Pulse State
    const [ripples, setRipples] = useState<{id: number, size: number}[]>([]);

    // Values State
    const [votes, setVotes] = useState<number[]>([0,0,0,0]);
    const valuesOpts = ["Customer First", "Integrity", "Innovation", "One Team"];

    // Scramble State
    const [currentSentence, setCurrentSentence] = useState("");
    const [scrambled, setScrambled] = useState<string[]>([]);
    const [solution, setSolution] = useState<string[]>([]);
    
    const startScramble = () => {
        const sentence = SCRAMBLE_SENTENCES[Math.floor(Math.random() * SCRAMBLE_SENTENCES.length)];
        setCurrentSentence(sentence);
        setScrambled(sentence.split(' ').sort(() => 0.5 - Math.random()));
        setSolution([]);
    };

    useEffect(() => {
        if(mode === 'scramble') {
            startScramble();
        }
    }, [mode]);

    const handlePulse = () => {
        const id = Date.now();
        setRipples(prev => [...prev, {id, size: 0}]);
        setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 2000);
    };

    const handleScrambleClick = (word: string) => {
        const targetWords = currentSentence.split(' ');
        const correctWord = targetWords[solution.length];
        
        if(word === correctWord) {
            setSolution([...solution, word]);
            
            // Remove only one instance of the word from scrambled
            const idx = scrambled.indexOf(word);
            if (idx > -1) {
                const newScrambled = [...scrambled];
                newScrambled.splice(idx, 1);
                setScrambled(newScrambled);
            }

            if(solution.length + 1 === targetWords.length) confetti();
        } else {
            // Shake effect or error
            const el = document.getElementById('scramble-area');
            el?.classList.add('animate-shake');
            setTimeout(() => el?.classList.remove('animate-shake'), 500);
        }
    };

    return (
        <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-8 relative overflow-hidden font-sans text-white">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title={config.title} instructions={config.help} />
            
            <div className="absolute top-6 left-6 z-20 flex gap-4">
                <button onClick={onBack} className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full font-bold text-sm uppercase flex items-center"><ArrowLeft size={16} className="mr-2"/> EXIT</button>
                <button onClick={() => setShowHelp(true)} className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full"><HelpCircle /></button>
            </div>

            {mode === 'polarity' && (
                <div className="w-full max-w-4xl text-center">
                    <h2 className="text-3xl font-bold mb-12 uppercase tracking-widest text-blue-400">Where do you stand?</h2>
                    <div className="flex justify-between text-2xl font-bold mb-8">
                        <input value={leftLabel} onChange={e => setLeftLabel(e.target.value)} className="bg-transparent text-left text-cyan-300 border-b border-white/20 focus:outline-none w-1/3" />
                        <input value={rightLabel} onChange={e => setRightLabel(e.target.value)} className="bg-transparent text-right text-pink-300 border-b border-white/20 focus:outline-none w-1/3" />
                    </div>
                    <div className="relative h-4 bg-slate-700 rounded-full">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-pink-500 -translate-y-1/2 rounded-full"></div>
                        <input 
                            type="range" min="0" max="100" value={val} 
                            onChange={e => setVal(parseInt(e.target.value))}
                            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        {/* Avatar */}
                        <div className="absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.5)] flex items-center justify-center text-slate-900 font-bold transition-all" style={{left: `calc(${val}% - 24px)`}}>
                            ME
                        </div>
                    </div>
                    <p className="mt-8 text-slate-500">Instruct participants to use Zoom Annotation Stamp to mark their spot on the line.</p>
                </div>
            )}

            {mode === 'pulse' && (
                <div className="relative w-full h-full flex items-center justify-center">
                    {ripples.map(r => (
                        <div key={r.id} className="absolute border-4 border-emerald-500 rounded-full animate-ping" style={{width: '200px', height: '200px'}}></div>
                    ))}
                    <button 
                        onMouseDown={handlePulse}
                        className="w-48 h-48 rounded-full bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.5)] flex items-center justify-center text-2xl font-black tracking-widest active:scale-95 transition-transform z-10"
                    >
                        PULSE
                    </button>
                </div>
            )}

            {mode === 'values' && (
                <div className="w-full max-w-4xl">
                    <h2 className="text-center text-2xl font-bold mb-8">Which value applies to this scenario?</h2>
                    <div className="grid grid-cols-2 gap-6">
                        {valuesOpts.map((v, i) => (
                            <button 
                                key={i} 
                                onClick={() => {const n=[...votes]; n[i]++; setVotes(n)}}
                                className="bg-slate-800 hover:bg-slate-700 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition-all group"
                            >
                                <div className="text-xl font-bold mb-4">{v}</div>
                                <div className="w-full bg-slate-900 h-4 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 transition-all" style={{width: `${votes[i] * 10}%`}}></div>
                                </div>
                                <div className="text-right text-xs text-slate-500 mt-2">{votes[i]} Votes</div>
                            </button>
                        ))}
                    </div>
                    <div className="flex justify-center mt-8">
                        <button onClick={() => setVotes([0,0,0,0])} className="text-slate-500 hover:text-white flex items-center"><RefreshCw size={16} className="mr-2"/> Reset Votes</button>
                    </div>
                </div>
            )}

            {mode === 'scramble' && (
                <div className="w-full max-w-4xl text-center" id="scramble-area">
                    <h2 className="text-slate-400 uppercase tracking-widest mb-8 font-bold">Reassemble the Statement</h2>
                    
                    {/* Solution Area */}
                    <div className="min-h-[80px] border-b-2 border-slate-700 mb-12 flex flex-wrap justify-center gap-2 p-4">
                        {solution.map((w, i) => (
                            <span key={i} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-xl animate-in zoom-in">{w}</span>
                        ))}
                        {solution.length === 0 && <span className="text-slate-600 italic">Click words below in order...</span>}
                    </div>

                    {/* Scrambled Area */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {scrambled.map((w, i) => (
                            <button 
                                key={i} 
                                onClick={() => handleScrambleClick(w)}
                                className="bg-slate-800 hover:bg-blue-600 border border-slate-700 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg transition-all hover:-translate-y-1"
                            >
                                {w}
                            </button>
                        ))}
                    </div>
                    
                    {scrambled.length === 0 && (
                        <button onClick={startScramble} className="mt-12 bg-white text-black px-8 py-3 rounded-full font-bold transition-transform hover:scale-105">
                            Play Again
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default TeamSync;