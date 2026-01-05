import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Target, Trophy, Mic2, Smile, Grid, Swords, Zap, MessageSquare, Globe, Volume2, Flower, Dice5, FileQuestion, Brain, User, Users, Wind, Heart, Archive, Feather, MousePointer, Palette, Search, Camera, Ghost, Hash, Hand, Music, Star, Hammer, RefreshCw, Activity, Mic, CloudRain, PenTool, Sliders, Timer, Layers, Layout, Video, Clock } from 'lucide-react';

import GameCard from './components/GameCard';
import TeamRevealer from './games/TeamRevealer';
import TruthOrDare from './games/TruthOrDare';
import RaffleEngine from './games/RaffleEngine';
import TalentScoreboard from './games/TalentScoreboard';
import IceBreaker from './games/IceBreaker';
import EmojiCharades from './games/EmojiCharades';
import VibeCourt from './games/VibeCourt';
import CryptidWars from './games/CryptidWars';
import Soundboard from './games/Soundboard';
import ZenGarden from './games/ZenGarden';
import ReviewRot from './games/ReviewRot';
import MandelaEffect from './games/MandelaEffect';
import ActivityDeck from './games/ActivityDeck';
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
import LiveCanvas from './games/LiveCanvas';
import TeamSync from './games/TeamSync';
import QuizShow from './games/QuizShow';
import TextChain from './games/TextChain';

import { GameRoute, GameCategory } from './types';

const GAMES: GameRoute[] = [
  // 1. Rapid Icebreakers
  { id: 'wordcloud', title: 'Word Cloud Live', description: 'Visual temperature check. Type feelings, see them grow.', icon: Hash, color: 'from-blue-500 to-indigo-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'polarity', title: 'Polarity Slider', description: 'Visualizes diversity of thought (e.g. Morning vs Night).', icon: Sliders, color: 'from-pink-500 to-purple-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'gif', title: 'Gif Battle', description: 'Find the best GIF for the prompt.', icon: Video, color: 'from-fuchsia-500 to-rose-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'mappin', title: 'Where in the World', description: 'Drop a pin on your dream destination.', icon: Globe, color: 'from-emerald-500 to-teal-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'truths', title: 'Two Truths, One Lie', description: 'Vote on which statement is false.', icon: User, color: 'from-amber-500 to-orange-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'icebreaker', title: 'Question Deck', description: 'Deep questions to get to know each other.', icon: Mic2, color: 'from-orange-500 to-amber-600', category: 'Rapid Icebreakers', isTeam: true },

  // 2. Team Cohesion
  { id: 'scramble', title: 'Mission Scramble', description: 'Unscramble the company mission statement together.', icon: Layout, color: 'from-blue-600 to-cyan-600', category: 'Team Cohesion', isTeam: true },
  { id: 'common', title: 'Common Ground', description: 'Find weird things you have in common.', icon: Users, color: 'from-teal-600 to-green-600', category: 'Team Cohesion', isTeam: true },
  { id: 'kudowall', title: 'Kudo Wall Live', description: 'Post sticky notes of thanks to colleagues.', icon: Heart, color: 'from-rose-500 to-pink-500', category: 'Team Cohesion', isTeam: true },
  { id: 'values', title: 'Values Vote', description: 'Vote on which company value matches the scenario.', icon: Vote, color: 'from-indigo-600 to-violet-600', category: 'Team Cohesion', isTeam: true },
  { id: 'time', title: 'The Time Machine', description: 'Connect over career history and pop culture.', icon: Archive, color: 'from-slate-500 to-gray-600', category: 'Team Cohesion', isTeam: true },
  { id: 'gratitude', title: 'Gratitude Bomb', description: 'Explosive positivity timer.', icon: Heart, color: 'from-rose-400 to-pink-600', category: 'Team Cohesion', isTeam: true },

  // 3. Creativity & Collaboration
  { id: 'whiteboard', title: 'Collab Whiteboard', description: 'Draw concepts and guess together.', icon: PenTool, color: 'from-purple-500 to-indigo-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'caption', title: 'Caption This', description: 'Write the funniest caption for office photos.', icon: MessageSquare, color: 'from-yellow-500 to-amber-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'story', title: 'Story Chain', description: 'Write a chaotic story one sentence at a time.', icon: FileQuestion, color: 'from-cyan-500 to-blue-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'charades', title: 'Emoji Translator', description: 'Guess the phrase from the emojis.', icon: Smile, color: 'from-yellow-400 to-orange-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'swag', title: 'Design Swag', description: 'Draw the best (or worst) company t-shirt.', icon: Palette, color: 'from-fuchsia-500 to-pink-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'pitch', title: 'Pitch It', description: 'Sell a ridiculous product.', icon: Zap, color: 'from-blue-500 to-cyan-500', category: 'Creativity & Collaboration', isTeam: true },

  // 4. Energy & Focus
  { id: 'focus', title: 'Focus Finder', description: 'Find the hidden object in the office scene.', icon: Search, color: 'from-red-500 to-orange-500', category: 'Energy & Focus', isTeam: true },
  { id: 'trivia', title: 'Rapid Fire Trivia', description: '10 questions in 60 seconds.', icon: Zap, color: 'from-yellow-500 to-amber-500', category: 'Energy & Focus', isTeam: true },
  { id: 'price', title: 'Price is Right', description: 'Guess the price of office items.', icon: DollarSign, color: 'from-green-500 to-emerald-500', category: 'Energy & Focus', isTeam: true },
  { id: 'debate', title: 'Debate Club', description: 'Argue for low-stakes topics (Pineapple on Pizza).', icon: MessageSquare, color: 'from-rose-500 to-red-500', category: 'Energy & Focus', isTeam: true },
  { id: 'pulse', title: 'Team Pulse', description: 'Click in sync without talking.', icon: Activity, color: 'from-cyan-500 to-teal-500', category: 'Energy & Focus', isTeam: true },
  { id: 'slowmo', title: 'Slow Mo Race', description: 'Move as slowly as possible.', icon: Clock, color: 'from-slate-500 to-slate-700', category: 'Energy & Focus', isTeam: true },

  // 5. HR Utilities
  { id: 'revealer', title: 'Team Revealer', description: 'Cyber-style team sorting.', icon: Rocket, color: 'from-cyan-500 to-blue-600', category: 'HR Utilities', isTeam: true },
  { id: 'raffle', title: 'Raffle Engine', description: 'Sci-fi extraction for giveaways.', icon: Grid, color: 'from-violet-500 to-indigo-600', category: 'HR Utilities', isTeam: true },
  { id: 'talent', title: 'Scoreboard', description: 'Judge panel for talent shows.', icon: Trophy, color: 'from-green-500 to-emerald-600', category: 'HR Utilities', isTeam: true },
  { id: 'sound', title: 'Soundboard', description: 'SFX for meetings (Airhorn etc).', icon: Volume2, color: 'from-zinc-500 to-zinc-700', category: 'HR Utilities', isTeam: true },
];

const CATEGORIES: GameCategory[] = ['Rapid Icebreakers', 'Team Cohesion', 'Creativity & Collaboration', 'Energy & Focus', 'HR Utilities'];

import { DollarSign, Vote } from 'lucide-react'; // Ensure import

const AboutMe: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <div className="flex flex-col items-center justify-center h-full p-8 max-w-2xl mx-auto relative">
    <button onClick={onBack} className="absolute top-0 left-0 text-slate-500 hover:text-white font-bold uppercase tracking-widest text-xs">Back to Dashboard</button>
    <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center mb-6 border-4 border-cyan-500 overflow-hidden">
        <User size={64} className="text-slate-600" />
    </div>
    <h1 className="text-4xl font-black mb-2 text-white">THE CREATOR</h1>
    <h2 className="text-cyan-500 font-bold tracking-widest uppercase mb-8">HR Technology Developer</h2>
    <p className="text-slate-400 text-center leading-relaxed mb-8 text-lg">
      Welcome to HR NEXUS v7.0. Optimized for Psychological Safety and Maximum Engagement.
    </p>
  </div>
);

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  const incrementPlayCount = (id: string) => {
      const current = parseInt(localStorage.getItem(`plays-${id}`) || '0');
      localStorage.setItem(`plays-${id}`, (current + 1).toString());
      setActiveGame(id);
  };

  const renderContent = () => {
    if (showAbout) return <AboutMe onBack={() => setShowAbout(false)} />;
    
    if (activeGame) {
        switch (activeGame) {
            // Utilities
            case 'revealer': return <TeamRevealer onBack={() => setActiveGame(null)} />;
            case 'raffle': return <RaffleEngine onBack={() => setActiveGame(null)} />;
            case 'talent': return <TalentScoreboard onBack={() => setActiveGame(null)} />;
            case 'sound': return <Soundboard onBack={() => setActiveGame(null)} />;
            
            // Engines (Live Canvas)
            case 'wordcloud': return <LiveCanvas mode="wordcloud" onBack={() => setActiveGame(null)} />;
            case 'whiteboard': return <LiveCanvas mode="whiteboard" onBack={() => setActiveGame(null)} />;
            case 'kudowall': return <LiveCanvas mode="kudowall" onBack={() => setActiveGame(null)} />;
            case 'mappin': return <LiveCanvas mode="mappin" onBack={() => setActiveGame(null)} />;
            case 'swag': return <LiveCanvas mode="swag" onBack={() => setActiveGame(null)} />;

            // Engines (Team Sync)
            case 'polarity': return <TeamSync mode="polarity" onBack={() => setActiveGame(null)} />;
            case 'pulse': return <TeamSync mode="pulse" onBack={() => setActiveGame(null)} />;
            case 'values': return <TeamSync mode="values" onBack={() => setActiveGame(null)} />;
            case 'scramble': return <TeamSync mode="scramble" onBack={() => setActiveGame(null)} />;

            // Engines (Quiz Show)
            case 'trivia': return <QuizShow mode="trivia" onBack={() => setActiveGame(null)} />;
            case 'price': return <QuizShow mode="price" onBack={() => setActiveGame(null)} />;
            case 'focus': return <QuizShow mode="focus" onBack={() => setActiveGame(null)} />;
            case 'time': return <QuizShow mode="time" onBack={() => setActiveGame(null)} />;

            // Engines (Text Chain)
            case 'story': return <TextChain mode="story" onBack={() => setActiveGame(null)} />;
            case 'truths': return <TextChain mode="truths" onBack={() => setActiveGame(null)} />;

            // Legacy / Standalone
            case 'icebreaker': return <IceBreaker onBack={() => setActiveGame(null)} />;
            case 'charades': return <EmojiCharades onBack={() => setActiveGame(null)} />;
            case 'gratitude': return <GratitudeBox onBack={() => setActiveGame(null)} />;
            
            // Activity Decks
            case 'gif': return <ActivityDeck mode="gif" onBack={() => setActiveGame(null)} />;
            case 'debate': return <ActivityDeck mode="debate" onBack={() => setActiveGame(null)} />;
            case 'common': return <ActivityDeck mode="common" onBack={() => setActiveGame(null)} />;
            case 'pitch': return <ActivityDeck mode="pitch" onBack={() => setActiveGame(null)} />;
            
            // Mini Challenges
            case 'caption': return <MiniChallenge mode="caption" onBack={() => setActiveGame(null)} />;
            case 'slowmo': return <MiniChallenge mode="slowmo" onBack={() => setActiveGame(null)} />;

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
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white font-['Rajdhani']">HR NEXUS <span className="text-slate-600 font-normal text-lg ml-2">v7.0</span></h1>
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
            key={activeGame || 'dashboard'}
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