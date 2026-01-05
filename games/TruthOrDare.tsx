import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, UserPlus, Play, RefreshCw, X, HelpCircle, Copy } from 'lucide-react';
import confetti from 'canvas-confetti';
import HelpModal from '../components/HelpModal';

const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#ec4899', '#f97316', '#06b6d4'];

const TRUTHS = [
    "What is the most unusual food you've ever eaten?",
    "What was your first job and did you like it?",
    "What is the last thing you Googled?",
    "What is your most used emoji?",
    "If you could trade places with anyone for a day, who would it be?",
    "What is a skill you pretend to have but actually don't?",
    "What is the most embarrassing thing you've done on a video call?",
    "If you had to listen to one song for the rest of your life, what would it be?",
    "What is your biggest office pet peeve?",
    "Have you ever eaten someone else's lunch from the fridge?",
    "What is the worst gift you have ever received?",
    "If you could have any superpower, what would it be?",
    "What is your favorite childhood cartoon?",
    "Have you ever fallen asleep during a movie?",
    "What is the messiest room in your house right now?",
    "Do you sing in the shower?",
    "What is a fashion trend you regret following?",
    "If you were a vegetable, what would you be?",
    "What is the funniest wifi name you have seen?",
    "Do you believe in aliens?",
    "What is your go-to karaoke song?",
    "Have you ever regifted a present?",
    "What is the longest you've gone without sleep?",
    "What is your favorite dad joke?",
    "If you won the lottery, what is the first thing you'd buy?",
    "What is a movie you've seen more than 10 times?",
    "Do you talk to your pets?",
    "What is the most adventurous thing you've ever done?",
    "Have you ever waved at someone who wasn't waving at you?",
    "What is your favorite smell?",
    "If you could time travel, would you go to the past or future?",
    "What is the weirdest app on your phone?",
    "Have you ever cut your own hair?",
    "What is your guilty pleasure TV show?",
    "If you could be an Olympic athlete, what sport would you play?",
    "Have you ever sent a text to the wrong person?",
    "What is the best piece of advice you've ever received?",
    "Do you prefer coffee or tea?",
    "What is your dream vacation destination?",
    "If you could have dinner with any historical figure, who would it be?"
];

const DARES = [
    "Do an impression of a celebrity.",
    "Draw a self-portrait with your non-dominant hand.",
    "Speak in a whisper for the next 2 minutes.",
    "Show us the last photo in your camera roll.",
    "Do 10 jumping jacks.",
    "Balance a book on your head for 1 minute.",
    "Make up a short rap about your job.",
    "Talk without moving your lips.",
    "Try to touch your nose with your tongue.",
    "Do your best evil laugh.",
    "Show us the oldest item on your desk.",
    "Act like a statue for 30 seconds.",
    "Speak in a robot voice for the next 3 turns.",
    "Tell a joke without laughing.",
    "Try to juggle 3 items near you.",
    "Walk like a crab across the room (or screen).",
    "Hum a song and let us guess it.",
    "Make a hat out of paper or office supplies.",
    "Do a dramatic reading of a shampoo bottle or snack wrapper.",
    "Pretend you are underwater.",
    "Mime eating a very sour lemon.",
    "Act like a news anchor reporting on the weather.",
    "Post a positive emoji in the team chat.",
    "Hold a plank for 15 seconds.",
    "Spin around in your chair 5 times.",
    "Make the sound of your favorite animal.",
    "Pretend to be invisible.",
    "High five the camera.",
    "Do a silent disco dance for 20 seconds.",
    "Compliment everyone on the call in 30 seconds.",
    "Try to lick your elbow.",
    "Speak with a fake accent for 1 minute.",
    "Draw a mustache on your face (digitally or real).",
    "Pretend to be a waiter taking an order.",
    "Read the last text message you received out loud (if appropriate).",
    "Act out your favorite movie scene.",
    "Pretend to be stuck in a box.",
    "Make a funny face and hold it for 10 seconds.",
    "Applaud for no reason.",
    "Pretend you are walking against a strong wind."
];

const TruthOrDare: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [players, setPlayers] = useState<string[]>(['Alice', 'Bob', 'Charlie', 'David']);
  const [newPlayer, setNewPlayer] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [mode, setMode] = useState<'spin' | 'choice' | 'challenge'>('spin');
  const [challenge, setChallenge] = useState<{type: string, text: string} | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef(0);

  const drawWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas || players.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const radius = width / 2 - 20;
    const arc = (2 * Math.PI) / players.length;

    ctx.clearRect(0, 0, width, height);
    ctx.translate(width / 2, height / 2);
    ctx.rotate(angleRef.current);

    players.forEach((player, i) => {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, i * arc, (i + 1) * arc);
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.rotate(i * arc + arc / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "bold 16px Inter";
      ctx.fillText(player, radius - 40, 5);
      ctx.restore();
    });
    
    // Center Cap
    ctx.rotate(-angleRef.current);
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, 2 * Math.PI);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.translate(-width / 2, -height / 2);
  };

  useEffect(() => {
    drawWheel();
  }, [players]);

  const spin = () => {
    if (isSpinning || players.length < 2) return;
    setIsSpinning(true);
    setWinner(null);
    setMode('spin');

    const randomSpin = Math.random() * 5 + 5; // 5 to 10 full spins
    const totalRotation = randomSpin * 2 * Math.PI;
    const duration = 4000;
    const startTime = performance.now();
    const startAngle = angleRef.current;

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4); // Ease out quart

      angleRef.current = startAngle + totalRotation * ease;
      drawWheel();

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        const currentAngle = angleRef.current % (2 * Math.PI);
        const arc = (2 * Math.PI) / players.length;
        let effectiveAngle = (1.5 * Math.PI - currentAngle) % (2 * Math.PI);
        if (effectiveAngle < 0) effectiveAngle += 2 * Math.PI;
        
        const winningIndex = Math.floor(effectiveAngle / arc);
        const winName = players[winningIndex];
        
        setWinner(winName);
        setMode('choice');
        confetti({ origin: { y: 0.7 } });
      }
    };
    requestAnimationFrame(animate);
  };

  const handleReveal = (type: 'TRUTH' | 'DARE') => {
      const pool = type === 'TRUTH' ? TRUTHS : DARES;
      const text = pool[Math.floor(Math.random() * pool.length)];
      setChallenge({ type, text });
      setMode('challenge');
  };

  const addPlayer = () => {
    if (newPlayer.trim()) {
        // Support bulk add via comma or newline
        const names = newPlayer.split(/[\n,]+/).map(n => n.trim()).filter(n => n.length > 0);
        setPlayers([...players, ...names]);
        setNewPlayer('');
    }
  };
  
  const removePlayer = (index: number) => {
      const newP = [...players];
      newP.splice(index, 1);
      setPlayers(newP);
  };

  return (
    <div className="h-full bg-slate-900 flex flex-col items-center overflow-hidden relative">
      <HelpModal 
        isOpen={showHelp} 
        onClose={() => setShowHelp(false)}
        title="Wheel of Fate"
        instructions={`1. Add Players: Type names manually or paste a list (e.g. from Zoom chat) into the box.\n\n2. Spin the Wheel: Click SPIN to randomly select a person.\n\n3. Truth or Dare: The winner must choose their fate. The game will generate a question or challenge for them.`}
      />

      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

      {/* Header */}
      <div className="w-full z-10 p-6 flex justify-between items-center bg-slate-950/80 border-b border-white/10 backdrop-blur-md">
        <button onClick={onBack} className="flex items-center text-slate-400 hover:text-white font-bold uppercase tracking-widest text-sm">
          <ArrowLeft size={16} className="mr-2" /> Back
        </button>
        <h1 className="font-['Orbitron'] text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">TRUTH // DARE</h1>
        
        <div className="flex gap-2 items-center">
             <button onClick={() => setShowHelp(true)} className="text-slate-400 hover:text-white mr-4"><HelpCircle /></button>
            <input 
                type="text" 
                value={newPlayer}
                onChange={(e) => setNewPlayer(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
                placeholder="Name or Paste List..." 
                className="bg-slate-800 border border-slate-700 text-white px-3 py-1 rounded text-sm focus:outline-none focus:border-pink-500 w-48"
            />
            <button onClick={addPlayer} className="bg-pink-600 hover:bg-pink-500 p-2 rounded text-white"><UserPlus size={16} /></button>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-center gap-12 p-8">
        
        {/* Wheel Section */}
        <div className="relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-red-500 z-20 drop-shadow-lg"></div>
            
            <motion.div 
                className="rounded-full border-8 border-slate-800 shadow-[0_0_50px_rgba(236,72,153,0.3)] bg-slate-950"
                animate={isSpinning ? { scale: 1.05 } : { scale: 1 }}
            >
                <canvas ref={canvasRef} width={500} height={500} className="w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full" />
            </motion.div>

            <button 
                onClick={spin}
                disabled={isSpinning}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-pink-600 to-purple-700 rounded-full text-white font-black font-['Orbitron'] border-4 border-slate-900 shadow-xl hover:scale-110 transition-transform disabled:opacity-50 disabled:scale-100 flex items-center justify-center"
            >
                SPIN
            </button>
        </div>

        {/* Action Panel */}
        <div className="w-full max-w-md h-[400px] relative">
            <AnimatePresence mode="wait">
                {mode === 'spin' && !winner && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="h-full flex flex-col justify-center items-center text-center p-8 bg-slate-800/50 rounded-2xl border border-white/5 backdrop-blur-sm"
                    >
                        <h2 className="text-slate-500 font-['Orbitron'] text-xl mb-4">PLAYERS</h2>
                        <div className="flex flex-wrap justify-center gap-2 max-h-[250px] overflow-y-auto">
                            {players.map((p, i) => (
                                <div key={i} className="bg-slate-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                                    {p} <button onClick={() => removePlayer(i)} className="hover:text-red-400"><X size={12}/></button>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {mode === 'choice' && winner && (
                    <motion.div 
                        key="choice"
                        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                        className="h-full flex flex-col justify-center items-center bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-pink-500/50 shadow-2xl p-8 text-center"
                    >
                        <h2 className="text-pink-400 font-bold tracking-widest mb-2">WINNER</h2>
                        <div className="text-4xl font-['Orbitron'] font-bold text-white mb-8">{winner}</div>
                        <p className="text-slate-400 mb-6">Choose your fate...</p>
                        <div className="flex gap-4 w-full">
                            <button onClick={() => handleReveal('TRUTH')} className="flex-1 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/50 transition-all hover:-translate-y-1">TRUTH</button>
                            <button onClick={() => handleReveal('DARE')} className="flex-1 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg shadow-red-900/50 transition-all hover:-translate-y-1">DARE</button>
                        </div>
                    </motion.div>
                )}

                {mode === 'challenge' && challenge && (
                    <motion.div 
                        key="challenge"
                        initial={{ rotateY: 90 }} animate={{ rotateY: 0 }} 
                        className="h-full flex flex-col justify-center items-center bg-white text-slate-900 rounded-2xl border-4 border-slate-900 shadow-2xl p-8 text-center"
                    >
                        <div className={`text-2xl font-black font-['Orbitron'] mb-6 px-6 py-2 rounded-full ${challenge.type === 'TRUTH' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'}`}>
                            {challenge.type}
                        </div>
                        <div className="text-3xl font-bold mb-8 leading-snug">
                            "{challenge.text}"
                        </div>
                        <button onClick={() => setMode('spin')} className="mt-auto px-8 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-700 transition-colors flex items-center">
                            <RefreshCw size={18} className="mr-2" /> Next Round
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default TruthOrDare;