import React, { useState, useEffect } from 'react';
import { ArrowLeft, HelpCircle, DollarSign, Crosshair, History, Timer, Settings, CheckSquare, Square, Play } from 'lucide-react';
import HelpModal from '../components/HelpModal';

type Mode = 'trivia' | 'price' | 'focus' | 'time';

const CONFIG: Record<Mode, {title: string, help: string, icon: any}> = {
    trivia: { title: "Team Trivia", help: "Select questions from the database. Read them out. First team to answer in chat wins.", icon: Timer },
    price: { title: "Price is Right", help: "Show an office item. Teams guess the retail price. Closest without going over wins.", icon: DollarSign },
    focus: { title: "Focus Finder", help: "Where's Waldo style. Find the specific item in the image as fast as possible.", icon: Crosshair },
    time: { title: "The Time Machine", help: "Enter a year. See a fact. Ask team: 'What were you doing in your career then?'", icon: History }
};

const TRIVIA_DATABASE = [
    "What is the powerhouse of the cell? (Mitochondria)",
    "Who wrote 'Hamlet'? (William Shakespeare)",
    "What is the capital of Japan? (Tokyo)",
    "What is the chemical symbol for Gold? (Au)",
    "What year did the Titanic sink? (1912)",
    "Which planet is known as the Red Planet? (Mars)",
    "What is the largest ocean on Earth? (Pacific)",
    "How many bones are in the adult human body? (206)",
    "What is the currency of the United Kingdom? (Pound Sterling)",
    "Who painted the Mona Lisa? (Leonardo da Vinci)",
    "What does 'HTTP' stand for? (HyperText Transfer Protocol)",
    "Which country gifted the Statue of Liberty to the USA? (France)",
    "What is the hardest natural substance on Earth? (Diamond)",
    "How many continents are there? (7)",
    "What is the square root of 64? (8)",
    "Who was the first person to walk on the moon? (Neil Armstrong)",
    "What is the main ingredient in guacamole? (Avocado)",
    "In which city would you find the Colosseum? (Rome)",
    "What is the chemical formula for water? (H2O)",
    "Who is the author of 'Harry Potter'? (J.K. Rowling)",
    "What is the fastest land animal? (Cheetah)",
    "What is the capital of Australia? (Canberra)",
    "Which element has the atomic number 1? (Hydrogen)",
    "Who discovered penicillin? (Alexander Fleming)",
    "What is the largest mammal in the world? (Blue Whale)",
    "In what year did World War II end? (1945)",
    "What is the smallest prime number? (2)",
    "Which planet is closest to the Sun? (Mercury)",
    "Who was the first female Prime Minister of the UK? (Margaret Thatcher)",
    "What is the longest river in the world? (Nile)",
    "Which organ pumps blood through the body? (Heart)",
    "What is the capital of Canada? (Ottawa)",
    "How many colors are in a rainbow? (7)",
    "Who wrote '1984'? (George Orwell)",
    "What is the freezing point of water in Celsius? (0)",
    "Which gas do plants absorb from the atmosphere? (Carbon Dioxide)",
    "What is the capital of France? (Paris)",
    "How many players are on a soccer team? (11)",
    "What is the largest planet in our solar system? (Jupiter)",
    "Who painted 'The Starry Night'? (Vincent van Gogh)",
    "What is the common name for sodium chloride? (Salt)",
    "Which country has the largest population? (India/China)",
    "What is the speed of light? (299,792,458 m/s)",
    "Who is known as the 'Father of Computers'? (Charles Babbage)",
    "What is the capital of Spain? (Madrid)",
    "Which animal is known as the 'King of the Jungle'? (Lion)",
    "What is the boiling point of water in Celsius? (100)",
    "Who wrote 'Pride and Prejudice'? (Jane Austen)",
    "What is the currency of Japan? (Yen)",
    "How many sides does a hexagon have? (6)"
];

const QuizShow: React.FC<{ mode: Mode, onBack: () => void }> = ({ mode, onBack }) => {
    const config = CONFIG[mode];
    const [showHelp, setShowHelp] = useState(false);
    
    // Trivia State
    const [selectedQuestions, setSelectedQuestions] = useState<string[]>(TRIVIA_DATABASE.slice(0, 10));
    const [tIndex, setTIndex] = useState(0);
    const [timer, setTimer] = useState(60);
    const [running, setRunning] = useState(false);
    const [isAdmin, setIsAdmin] = useState(true); // Start in admin mode for selection

    // Price State
    const [priceItem, setPriceItem] = useState({name: "Herman Miller Aeron Chair", price: 1445});
    const [showPrice, setShowPrice] = useState(false);

    // Time State
    const [year, setYear] = useState(2010);
    const [fact, setFact] = useState("Instagram was launched.");

    // Focus State
    const [found, setFound] = useState(false);

    // Trivia Timer
    useEffect(() => {
        let i: any;
        if(running && timer > 0) i = setInterval(() => setTimer(t=>t-1), 1000);
        return () => clearInterval(i);
    }, [running, timer]);

    const getFact = (y: number) => {
        if(y < 1990) return "The Berlin Wall fell (1989).";
        if(y < 2000) return "Google was founded (1998).";
        if(y < 2005) return "Facebook launched (2004).";
        if(y < 2010) return "The first iPhone released (2007).";
        if(y < 2015) return "Gangnam Style broke YouTube (2012).";
        return "Remote work became the new normal (2020).";
    }

    const toggleQuestion = (q: string) => {
        if (selectedQuestions.includes(q)) {
            setSelectedQuestions(selectedQuestions.filter(i => i !== q));
        } else {
            setSelectedQuestions([...selectedQuestions, q]);
        }
    };

    return (
        <div className="h-full bg-zinc-950 flex flex-col items-center justify-center p-8 relative overflow-hidden font-mono text-white">
            <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title={config.title} instructions={config.help} />
            
            <div className="absolute top-6 left-6 z-20 flex gap-4">
                <button onClick={onBack} className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full font-bold text-sm uppercase flex items-center"><ArrowLeft size={16} className="mr-2"/> EXIT</button>
                <button onClick={() => setShowHelp(true)} className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full"><HelpCircle /></button>
                {mode === 'trivia' && (
                    <button onClick={() => setIsAdmin(!isAdmin)} className={`px-4 py-2 rounded-full font-bold text-sm uppercase flex items-center ${isAdmin ? 'bg-yellow-500 text-black' : 'bg-white/10 text-white'}`}>
                        <Settings size={16} className="mr-2"/> {isAdmin ? 'Setup Mode' : 'Play Mode'}
                    </button>
                )}
            </div>

            {mode === 'trivia' && (
                isAdmin ? (
                    <div className="w-full max-w-4xl h-[80vh] flex flex-col">
                        <h2 className="text-2xl font-bold mb-4 text-yellow-500">SELECT QUESTIONS ({selectedQuestions.length})</h2>
                        <div className="flex-1 overflow-y-auto bg-zinc-900 border border-zinc-800 rounded-xl p-4 grid grid-cols-1 gap-2">
                            {TRIVIA_DATABASE.map((q, i) => (
                                <div 
                                    key={i} 
                                    onClick={() => toggleQuestion(q)}
                                    className={`p-3 rounded cursor-pointer flex items-center transition-colors ${selectedQuestions.includes(q) ? 'bg-green-900/30 border border-green-500 text-green-100' : 'bg-zinc-800 text-zinc-500 hover:bg-zinc-700'}`}
                                >
                                    {selectedQuestions.includes(q) ? <CheckSquare className="mr-3 text-green-500"/> : <Square className="mr-3"/>}
                                    {q}
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex justify-end">
                            <button onClick={() => {setIsAdmin(false); setTIndex(0);}} className="bg-green-600 hover:bg-green-500 text-black font-bold px-8 py-3 rounded-full flex items-center">
                                <Play className="mr-2"/> START QUIZ
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="text-center w-full max-w-3xl">
                        <div className="text-sm font-bold text-zinc-500 mb-4 uppercase tracking-widest">Question {tIndex + 1} of {selectedQuestions.length}</div>
                        <div className="text-[8rem] font-bold text-yellow-500 mb-8 leading-none">{timer}</div>
                        <div className="bg-zinc-800 p-12 rounded-2xl border-4 border-zinc-700 shadow-2xl mb-8 min-h-[300px] flex items-center justify-center">
                            <div className="text-3xl md:text-5xl font-bold leading-tight">{selectedQuestions[tIndex]}</div>
                        </div>
                        <div className="flex gap-4 justify-center">
                            <button onClick={() => setRunning(!running)} className="bg-green-600 px-8 py-4 rounded-xl font-bold text-xl uppercase hover:bg-green-500 w-48">{running ? 'Pause' : 'Start Timer'}</button>
                            <button onClick={() => { setTIndex((tIndex+1)%selectedQuestions.length); setTimer(60); setRunning(false); }} className="bg-blue-600 px-8 py-4 rounded-xl font-bold text-xl uppercase hover:bg-blue-500 w-48">Next Q</button>
                        </div>
                    </div>
                )
            )}

            {mode === 'price' && (
                <div className="text-center w-full max-w-2xl">
                    <div className="bg-white text-black p-8 rounded-xl shadow-2xl rotate-1 mb-12">
                        <div className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-2">Item For Bid</div>
                        <div className="text-4xl font-black">{priceItem.name}</div>
                    </div>
                    
                    <div className="flex justify-center mb-12">
                        {showPrice ? (
                            <div className="text-8xl font-black text-green-500 animate-in zoom-in">${priceItem.price}</div>
                        ) : (
                            <div className="text-8xl font-black text-zinc-700">?????</div>
                        )}
                    </div>

                    <button onClick={() => setShowPrice(!showPrice)} className="bg-yellow-500 text-black px-12 py-4 rounded-full font-black text-2xl uppercase hover:bg-yellow-400 shadow-lg transform transition-transform active:scale-95">
                        {showPrice ? 'Hide Price' : 'Reveal Price'}
                    </button>
                </div>
            )}

            {mode === 'time' && (
                <div className="text-center w-full max-w-2xl">
                    <div className="mb-12">
                        <label className="block text-zinc-500 text-sm font-bold uppercase tracking-widest mb-4">Set Destination Year</label>
                        <input 
                            type="number" 
                            value={year} 
                            onChange={(e) => {setYear(parseInt(e.target.value)); setFact(getFact(parseInt(e.target.value)))}}
                            className="bg-black border-2 border-green-500 text-green-500 font-mono text-8xl text-center p-4 rounded-xl w-full focus:outline-none focus:shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                        />
                    </div>
                    
                    <div className="bg-zinc-800 p-8 rounded-xl border border-zinc-700">
                        <div className="text-sm text-zinc-400 uppercase tracking-widest mb-2">Historical Context</div>
                        <div className="text-2xl font-bold text-white">{fact}</div>
                    </div>
                    
                    <div className="mt-12 text-zinc-500 italic">
                        Prompt: "Where were you working in {year}?"
                    </div>
                </div>
            )}

            {mode === 'focus' && (
                <div className="relative w-full h-full flex items-center justify-center">
                    <div className="relative border-4 border-white rounded-lg overflow-hidden cursor-crosshair group" onClick={() => setFound(true)}>
                        <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200" alt="Office" className="max-h-[80vh] object-contain" />
                        <div className="absolute top-4 left-4 bg-black/70 text-white px-4 py-2 rounded backdrop-blur pointer-events-none">
                            Find the <span className="text-red-400 font-bold">RED CHAIR</span>
                        </div>
                        {found && (
                            <div className="absolute inset-0 bg-green-500/30 flex items-center justify-center animate-in fade-in">
                                <div className="bg-white text-green-600 px-8 py-4 rounded-xl font-black text-4xl shadow-2xl">FOUND IT!</div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuizShow;