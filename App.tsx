import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Target, Trophy, Mic2, Smile, Grid, Gavel, Swords, Sparkles, AlertTriangle, Zap, MessageSquare, Globe, Volume2, Clock, Flower, Dice5, FileQuestion, Brain, Megaphone, User, ShieldCheck, Users, Wind, Heart, Archive, Feather, MousePointer, Palette, Search, Camera, Ghost, Map, Hash, Pause, Hand, Music, Star, Hammer, RefreshCw, Activity, Mic, CloudRain } from 'lucide-react';

import GameCard from './components/GameCard';
import TeamRevealer from './games/TeamRevealer';
import TruthOrDare from './games/TruthOrDare';
import RaffleEngine from './games/RaffleEngine';
import TalentScoreboard from './games/TalentScoreboard';
import IceBreaker from './games/IceBreaker';
import EmojiCharades from './games/EmojiCharades';
import VibeCourt from './games/VibeCourt';
import CryptidWars from './games/CryptidWars';
import CorpTarot from './games/CorpTarot';
import MeetingBingo from './games/MeetingBingo';
import Soundboard from './games/Soundboard';
import BombTimer from './games/BombTimer';
import ZenGarden from './games/ZenGarden';
import ReviewRot from './games/ReviewRot';
import MandelaEffect from './games/MandelaEffect';
import TopicTerror from './games/TopicTerror';
import ActivityDeck from './games/ActivityDeck';
import LobbySimulator from './games/LobbySimulator';
import GratitudeBox from './games/GratitudeBox';
import GravityTyper from './games/GravityTyper';
import PixelSand from './games/PixelSand';
import NeonEtch from './games/NeonEtch';
import ExcuseGenerator from './games/ExcuseGenerator';
import MiniChallenge from './games/MiniChallenge';
import StressWall from './games/StressWall';
import BeatMaker from './games/BeatMaker';
import MoodMap from './games/MoodMap';
import DecisionBall from './games/DecisionBall';
import JargonBot from './games/JargonBot';
import SpeedReader from './games/SpeedReader';
import SyncClap from './games/SyncClap';
import VoiceViz from './games/VoiceViz';
import TypeMusic from './games/TypeMusic';
import StarField from './games/StarField';
import Telepathy from './games/Telepathy';
import RainMaker from './games/RainMaker';

import { GameRoute, GameCategory } from './types';

const GAMES: GameRoute[] = [
  // 1. Physics & Destruction
  { id: 'gravity', title: 'Gravity Typer', description: 'Type words and watch them fall with physics.', icon: Feather, color: 'from-blue-700 to-slate-800', category: 'Physics & Destruction' },
  { id: 'wall', title: 'Wall of Worry', description: 'Type stressors on bricks and smash them.', icon: Hammer, color: 'from-red-700 to-stone-800', category: 'Physics & Destruction', isTeam: true },
  { id: 'ball', title: 'Decision Ball', description: 'Plinko physics to make team choices.', icon: Activity, color: 'from-yellow-600 to-orange-700', category: 'Physics & Destruction', isTeam: true },
  { id: 'sand', title: 'Pixel Sand', description: 'Falling sand art simulation.', icon: MousePointer, color: 'from-yellow-600 to-orange-700', category: 'Physics & Destruction' },

  // 2. Audio & Music
  { id: 'beat', title: 'Beat Maker', description: 'Collaborative 16-step sequencer.', icon: Music, color: 'from-cyan-600 to-blue-700', category: 'Audio & Music', isTeam: true },
  { id: 'typemusic', title: 'Type Orchestra', description: 'Every letter plays a musical note.', icon: Music, color: 'from-violet-600 to-fuchsia-700', category: 'Audio & Music' },
  { id: 'voice', title: 'Voice Visualizer', description: 'Microphone reactive geometry.', icon: Mic, color: 'from-emerald-500 to-teal-600', category: 'Audio & Music' },
  { id: 'rain', title: 'Rainmaker', description: 'White noise ambience generator.', icon: CloudRain, color: 'from-slate-500 to-gray-600', category: 'Audio & Music' },
  { id: 'sound', title: 'Soundboard', description: 'SFX for meetings (Airhorn etc).', icon: Volume2, color: 'from-zinc-500 to-zinc-700', category: 'Audio & Music', isTeam: true },

  // 3. Generative Art
  { id: 'zen', title: 'Zen Garden', description: 'Interactive visual relaxation particles.', icon: Flower, color: 'from-indigo-400 to-purple-400', category: 'Generative Art' },
  { id: 'etch', title: 'Neon Etch', description: 'Symmetrical kaleidoscope drawing tool.', icon: Palette, color: 'from-fuchsia-500 to-cyan-500', category: 'Generative Art' },
  { id: 'star', title: 'Star Field', description: 'Create your own drifting galaxy.', icon: Star, color: 'from-slate-900 to-black', category: 'Generative Art' },
  { id: 'cloud', title: 'Cloud Gazing', description: 'Look at clouds, say what you see.', icon: Wind, color: 'from-sky-400 to-blue-500', category: 'Generative Art', isTeam: true },

  // 4. Social & Sync
  { id: 'mood', title: 'Mood Heatmap', description: 'Real-time team sentiment tracking.', icon: Activity, color: 'from-pink-500 to-orange-500', category: 'Social & Sync', isTeam: true },
  { id: 'sync', title: 'Sync Clap', description: 'Visual metronome for team clapping.', icon: Hand, color: 'from-blue-500 to-indigo-600', category: 'Social & Sync', isTeam: true },
  { id: 'telepathy', title: 'Telepathy Test', description: 'Match your choice with the computer.', icon: Brain, color: 'from-purple-500 to-indigo-500', category: 'Social & Sync' },
  { id: 'gratitude', title: 'Gratitude Bomb', description: 'Explosive positivity timer.', icon: Heart, color: 'from-rose-400 to-pink-600', category: 'Social & Sync', isTeam: true },
  { id: 'scavenger', title: 'Scavenger Hunt', description: 'Find digital or physical items fast.', icon: Search, color: 'from-emerald-600 to-teal-700', category: 'Social & Sync', isTeam: true },

  // 5. Text & Logic
  { id: 'jargon', title: 'Jargon Buster', description: 'Translate human speech to Corporate.', icon: Hash, color: 'from-blue-800 to-slate-900', category: 'Text & Logic' },
  { id: 'speed', title: 'Speed Reader', description: 'Train reading speed at 500wpm.', icon: Zap, color: 'from-yellow-500 to-red-500', category: 'Text & Logic' },
  { id: 'excuse', title: 'Excuse Generator', description: 'Slot machine for ridiculous excuses.', icon: RefreshCw, color: 'from-indigo-500 to-blue-600', category: 'Text & Logic' },
  { id: 'mandela', title: 'Mandela Effect', description: 'Visual memory quiz. Which is real?', icon: Brain, color: 'from-fuchsia-500 to-purple-600', category: 'Text & Logic', isTeam: true },
  { id: 'review', title: 'Review Rot', description: 'Guess the product from the 1-star review.', icon: FileQuestion, color: 'from-red-500 to-orange-600', category: 'Text & Logic', isTeam: true },
  { id: 'translator', title: 'Bad Translator', description: 'Guess the garbled quote.', icon: Globe, color: 'from-orange-500 to-amber-600', category: 'Text & Logic', isTeam: true },
  { id: 'backward', title: 'Backward Words', description: 'Read reversed words, type them correctly.', icon: Hash, color: 'from-violet-500 to-purple-500', category: 'Text & Logic', isTeam: true },
  { id: 'map', title: 'Memory Map', description: 'Draw the world map from memory.', icon: Map, color: 'from-emerald-500 to-green-600', category: 'Text & Logic', isTeam: true },

  // 6. HR Utilities
  { id: 'lobby', title: 'Lobby Simulator', description: 'Simulate a Game Lobby.', icon: Users, color: 'from-indigo-600 to-purple-700', category: 'HR Utilities', isTeam: true },
  { id: 'revealer', title: 'Team Revealer', description: 'Cyber-style team sorting.', icon: Rocket, color: 'from-cyan-500 to-blue-600', category: 'HR Utilities', isTeam: true },
  { id: 'raffle', title: 'Raffle Engine', description: 'Sci-fi extraction for giveaways.', icon: Grid, color: 'from-violet-500 to-indigo-600', category: 'HR Utilities', isTeam: true },
  { id: 'talent', title: 'Scoreboard', description: 'Judge panel for talent shows.', icon: Trophy, color: 'from-green-500 to-emerald-600', category: 'HR Utilities', isTeam: true },
  { id: 'timer', title: 'Bomb Timer', description: 'Stressful countdown for speakers.', icon: Clock, color: 'from-red-600 to-red-800', category: 'HR Utilities', isTeam: true },
  
  // Activity Decks (Grouped)
  { id: 'truth', title: 'Truth or Dare', description: 'Wheel of fate for spicy questions.', icon: Target, color: 'from-pink-500 to-rose-600', category: 'Social & Sync', isTeam: true },
  { id: 'icebreaker', title: 'Icebreaker', description: 'Deep questions deck.', icon: Mic2, color: 'from-orange-500 to-amber-600', category: 'Social & Sync', isTeam: true },
  { id: 'charades', title: 'Emoji Charades', description: 'Guess the movie from emojis.', icon: Smile, color: 'from-yellow-400 to-orange-500', category: 'Text & Logic', isTeam: true },
  { id: 'vibe', title: 'Vibe Court', description: 'Judge your coworkers guilty or innocent.', icon: Gavel, color: 'from-amber-700 to-yellow-800', category: 'Social & Sync', isTeam: true },
  { id: 'cryptid', title: 'Cryptid Wars', description: 'RNG Battler: Employee vs Employee.', icon: Swords, color: 'from-green-600 to-emerald-800', category: 'Physics & Destruction', isTeam: true },
  { id: 'tarot', title: 'Corp Tarot', description: 'Mystical career readings.', icon: Sparkles, color: 'from-purple-600 to-fuchsia-800', category: 'Text & Logic' },
  { id: 'bingo', title: 'Meeting Bingo', description: 'Interactive buzzword board.', icon: Dice5, color: 'from-blue-400 to-blue-600', category: 'Text & Logic' },
  
  // Activity Deck Variants
  { id: 'ick', title: 'The Ick', description: 'Debate professional dealbreakers.', icon: AlertTriangle, color: 'from-lime-500 to-green-600', category: 'Social & Sync', isTeam: true },
  { id: 'pitch', title: 'Pitch It', description: 'Sell a product with a constraint.', icon: Zap, color: 'from-blue-500 to-cyan-500', category: 'Social & Sync', isTeam: true },
  { id: 'nhie', title: 'Never Have I Ever', description: 'Workplace edition spicy questions.', icon: MessageSquare, color: 'from-rose-500 to-red-600', category: 'Social & Sync', isTeam: true },
  { id: 'capsule', title: 'Time Capsule', description: 'Future memories & reflections.', icon: Archive, color: 'from-cyan-500 to-blue-500', category: 'Social & Sync' },
  { id: 'silly', title: 'Silly Challenges', description: 'Physical challenges (Statues, Hats).', icon: Smile, color: 'from-yellow-400 to-amber-500', category: 'Social & Sync', isTeam: true },
  { id: 'statues', title: 'Statues', description: 'Freeze when the music stops.', icon: Ghost, color: 'from-stone-500 to-stone-700', category: 'Social & Sync', isTeam: true },
  { id: 'camo', title: 'Background Camo', description: 'Disappear into your background.', icon: Camera, color: 'from-green-800 to-stone-800', category: 'Social & Sync', isTeam: true },
  { id: 'touchblue', title: 'Touch Blue', description: 'Find color, touch camera.', icon: Hand, color: 'from-blue-600 to-indigo-700', category: 'Social & Sync', isTeam: true },
  { id: 'colorhunt', title: 'Color Hunt', description: 'Run and find colored objects.', icon: Palette, color: 'from-pink-500 to-rose-500', category: 'Social & Sync', isTeam: true },
  { id: 'slowmo', title: 'Slow Mo Race', description: 'Move as slowly as possible.', icon: Clock, color: 'from-slate-500 to-slate-700', category: 'Social & Sync', isTeam: true },
  { id: 'topic', title: 'Topic Terror', description: 'Improv timer. Talk for 60 seconds.', icon: Megaphone, color: 'from-yellow-400 to-orange-500', category: 'Text & Logic', isTeam: true },
];

const CATEGORIES: GameCategory[] = ['Physics & Destruction', 'Audio & Music', 'Generative Art', 'Social & Sync', 'Text & Logic', 'HR Utilities'];

const Disclaimer: React.FC<{ onAccept: () => void }> = ({ onAccept }) => (
  <div className="flex flex-col items-center justify-center h-full p-8 text-center max-w-2xl mx-auto">
    <ShieldCheck size={64} className="text-cyan-500 mb-6" />
    <h1 className="text-3xl font-black mb-6 tracking-widest uppercase">Legal Disclaimer & Usage Agreement</h1>
    <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl text-left text-slate-300 text-sm mb-8 overflow-y-auto max-h-[400px]">
      <p className="mb-4"><strong>1. Educational & Entertainment Purpose Only:</strong> This application ("HR NEXUS") is a facilitator tool designed exclusively for educational, team-building, and entertainment purposes within a corporate or social setting.</p>
      <p className="mb-4"><strong>2. User Responsibility:</strong> The Host (User) assumes full responsibility for the content, questions, and interactions facilitated through this tool.</p>
      <p>By clicking "I ACCEPT", you acknowledge that you have read, understood, and agreed to these terms.</p>
    </div>
    <button onClick={onAccept} className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-12 rounded-full uppercase tracking-widest shadow-lg transition-transform hover:scale-105">
      I Accept These Terms
    </button>
  </div>
);

const AboutMe: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <div className="flex flex-col items-center justify-center h-full p-8 max-w-2xl mx-auto relative">
    <button onClick={onBack} className="absolute top-0 left-0 text-slate-500 hover:text-white font-bold uppercase tracking-widest text-xs">Back to Dashboard</button>
    <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center mb-6 border-4 border-cyan-500 overflow-hidden">
        <User size={64} className="text-slate-600" />
    </div>
    <h1 className="text-4xl font-black mb-2 text-white">THE CREATOR</h1>
    <h2 className="text-cyan-500 font-bold tracking-widest uppercase mb-8">HR Technology Developer</h2>
    <p className="text-slate-400 text-center leading-relaxed mb-8 text-lg">
      Welcome to HR NEXUS v6.0. Expanded with 50+ unique physics, audio, and logic concepts.
    </p>
  </div>
);

const App: React.FC = () => {
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  const incrementPlayCount = (id: string) => {
      const current = parseInt(localStorage.getItem(`plays-${id}`) || '0');
      localStorage.setItem(`plays-${id}`, (current + 1).toString());
      setActiveGame(id);
  };

  const renderContent = () => {
    if (!hasAcceptedTerms) return <Disclaimer onAccept={() => setHasAcceptedTerms(true)} />;
    if (showAbout) return <AboutMe onBack={() => setShowAbout(false)} />;
    
    if (activeGame) {
        switch (activeGame) {
            case 'lobby': return <LobbySimulator onBack={() => setActiveGame(null)} />;
            case 'revealer': return <TeamRevealer onBack={() => setActiveGame(null)} />;
            case 'truth': return <TruthOrDare onBack={() => setActiveGame(null)} />;
            case 'raffle': return <RaffleEngine onBack={() => setActiveGame(null)} />;
            case 'talent': return <TalentScoreboard onBack={() => setActiveGame(null)} />;
            case 'icebreaker': return <IceBreaker onBack={() => setActiveGame(null)} />;
            case 'charades': return <EmojiCharades onBack={() => setActiveGame(null)} />;
            case 'vibe': return <VibeCourt onBack={() => setActiveGame(null)} />;
            case 'cryptid': return <CryptidWars onBack={() => setActiveGame(null)} />;
            case 'tarot': return <CorpTarot onBack={() => setActiveGame(null)} />;
            case 'bingo': return <MeetingBingo onBack={() => setActiveGame(null)} />;
            case 'sound': return <Soundboard onBack={() => setActiveGame(null)} />;
            case 'timer': return <BombTimer onBack={() => setActiveGame(null)} />;
            case 'zen': return <ZenGarden onBack={() => setActiveGame(null)} />;
            case 'gratitude': return <GratitudeBox onBack={() => setActiveGame(null)} />;
            case 'review': return <ReviewRot onBack={() => setActiveGame(null)} />;
            case 'mandela': return <MandelaEffect onBack={() => setActiveGame(null)} />;
            case 'topic': return <TopicTerror onBack={() => setActiveGame(null)} />;
            
            // New Engines
            case 'gravity': return <GravityTyper onBack={() => setActiveGame(null)} />;
            case 'sand': return <PixelSand onBack={() => setActiveGame(null)} />;
            case 'etch': return <NeonEtch onBack={() => setActiveGame(null)} />;
            case 'excuse': return <ExcuseGenerator onBack={() => setActiveGame(null)} />;
            case 'wall': return <StressWall onBack={() => setActiveGame(null)} />;
            case 'beat': return <BeatMaker onBack={() => setActiveGame(null)} />;
            case 'mood': return <MoodMap onBack={() => setActiveGame(null)} />;
            case 'ball': return <DecisionBall onBack={() => setActiveGame(null)} />;
            case 'jargon': return <JargonBot onBack={() => setActiveGame(null)} />;
            case 'speed': return <SpeedReader onBack={() => setActiveGame(null)} />;
            case 'sync': return <SyncClap onBack={() => setActiveGame(null)} />;
            case 'voice': return <VoiceViz onBack={() => setActiveGame(null)} />;
            case 'typemusic': return <TypeMusic onBack={() => setActiveGame(null)} />;
            case 'star': return <StarField onBack={() => setActiveGame(null)} />;
            case 'telepathy': return <Telepathy onBack={() => setActiveGame(null)} />;
            case 'rain': return <RainMaker onBack={() => setActiveGame(null)} />;

            // Activity Deck Variants
            case 'ick': return <ActivityDeck mode="ick" onBack={() => setActiveGame(null)} />;
            case 'pitch': return <ActivityDeck mode="pitch" onBack={() => setActiveGame(null)} />;
            case 'nhie': return <ActivityDeck mode="nhie" onBack={() => setActiveGame(null)} />;
            case 'translator': return <ActivityDeck mode="translator" onBack={() => setActiveGame(null)} />;
            case 'capsule': return <ActivityDeck mode="capsule" onBack={() => setActiveGame(null)} />;
            case 'silly': return <ActivityDeck mode="silly" onBack={() => setActiveGame(null)} />;
            
            // Mini Challenge Wrapper
            case 'scavenger':
            case 'camo':
            case 'colorhunt':
            case 'cloud':
            case 'map':
            case 'backward':
            case 'statues':
            case 'silent':
            case 'touchblue':
            case 'slowmo':
                return <MiniChallenge mode={activeGame} onBack={() => setActiveGame(null)} />;

            default: return null;
        }
    }

    // Dashboard
    return (
        <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="h-full flex flex-col relative"
        >
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-indigo-900/20 to-transparent pointer-events-none" />
            
            <header className="px-8 pt-8 pb-4 z-10">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-8 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white font-['Rajdhani']">HR NEXUS <span className="text-slate-600 font-normal text-lg ml-2">v6.0</span></h1>
                        </div>
                        <p className="text-slate-400 text-sm md:text-base max-w-xl">
                            The Ultimate Engagement Suite. {GAMES.length} Interactive Tools.
                        </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                         <button onClick={() => setShowAbout(true)} className="text-xs font-bold text-cyan-500 uppercase tracking-widest hover:text-white transition-colors">About The Creator</button>
                         <div className="text-green-500 font-mono text-sm">ONLINE // READY</div>
                    </div>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 md:p-8 z-10 scroll-smooth">
                <div className="max-w-7xl mx-auto space-y-12 pb-16">
                    {CATEGORIES.map((cat, catIdx) => (
                        <div key={cat}>
                            <h2 className="text-xl font-black text-slate-500 uppercase tracking-widest mb-6 border-b border-slate-800 pb-2 sticky top-0 bg-slate-950/90 backdrop-blur z-20 py-2">{catIdx + 1}. {cat}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {GAMES.filter(g => g.category === cat).map((game) => (
                                    <motion.div
                                        key={game.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.05 }}
                                    >
                                        <GameCard game={game} onClick={incrementPlayCount} />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </motion.div>
    );
  };

  return (
    <div className="h-screen w-screen bg-slate-950 text-white overflow-hidden font-sans selection:bg-cyan-500 selection:text-black">
      <AnimatePresence mode="wait">
        <motion.div 
            key={hasAcceptedTerms ? (activeGame || 'dashboard') : 'disclaimer'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
        >
            {renderContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default App;