import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Target, Trophy, Mic2, Smile, Grid, Swords, Zap, MessageSquare, Globe, Volume2, Flower, Dice5, FileQuestion, Brain, User, ShieldCheck, Users, Wind, Heart, Archive, Feather, MousePointer, Palette, Search, Camera, Ghost, Hash, Hand, Music, Star, Hammer, RefreshCw, Activity, Mic, CloudRain, PenTool, Sliders, Timer, Layers, Layout, Video, Clock, List, Flame, Shuffle, HelpCircle, Film, UserPlus, ArrowLeft } from 'lucide-react';

import GameCard from './components/GameCard';
import TeamRevealer from './games/TeamRevealer';
import TruthOrDare from './games/TruthOrDare';
import RaffleEngine from './games/RaffleEngine';
import TalentScoreboard from './games/TalentScoreboard';
import IceBreaker from './games/IceBreaker';
import EmojiCharades from './games/EmojiCharades';
import Soundboard from './games/Soundboard';
import ReviewRot from './games/ReviewRot';
import MandelaEffect from './games/MandelaEffect';
import ActivityDeck from './games/ActivityDeck';
import MiniChallenge from './games/MiniChallenge';
import Leaderboard from './games/Leaderboard';
import LiveCanvas from './games/LiveCanvas';
import TeamSync from './games/TeamSync';
import QuizShow from './games/QuizShow';
import TextChain from './games/TextChain';
import Disclaimer from './components/Disclaimer';
import AboutDeveloper from './components/AboutDeveloper';

import { GameRoute, GameCategory } from './types';

const GAMES: GameRoute[] = [
  // 1. Rapid Icebreakers
  { id: 'wordcloud', title: 'Word Cloud Live', description: 'Visual temperature check.', icon: Hash, color: 'from-blue-500 to-indigo-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'polarity', title: 'Polarity Slider', description: 'Visualizes diversity of thought.', icon: Sliders, color: 'from-pink-500 to-purple-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'gif', title: 'Gif Battle', description: 'Find the best GIF.', icon: Video, color: 'from-fuchsia-500 to-rose-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'mappin', title: 'Where in the World', description: 'Drop a pin on the map.', icon: Globe, color: 'from-emerald-500 to-teal-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'truths', title: 'Two Truths, One Lie', description: 'Spot the lie.', icon: User, color: 'from-amber-500 to-orange-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'icebreaker', title: 'Question Deck', description: 'Deep questions.', icon: Mic2, color: 'from-orange-500 to-amber-600', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'roulette', title: 'Camera Roll', description: 'Share a photo from your phone.', icon: Camera, color: 'from-indigo-400 to-indigo-600', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'bucket', title: 'Dream Board', description: 'Share bucket list items.', icon: Star, color: 'from-sky-400 to-blue-500', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'common', title: 'Common Ground', description: 'Find weird connections.', icon: Users, color: 'from-teal-600 to-green-600', category: 'Rapid Icebreakers', isTeam: true },
  { id: 'rather', title: 'This or That', description: 'Hard choices.', icon: Shuffle, color: 'from-cyan-500 to-cyan-700', category: 'Rapid Icebreakers', isTeam: true },

  // 2. Team Cohesion
  { id: 'scramble', title: 'Mission Scramble', description: 'Unscramble the mission.', icon: Layout, color: 'from-blue-600 to-cyan-600', category: 'Team Cohesion', isTeam: true },
  { id: 'kudowall', title: 'Kudo Wall Live', description: 'Post sticky notes of thanks.', icon: Heart, color: 'from-rose-500 to-pink-500', category: 'Team Cohesion', isTeam: true },
  { id: 'values', title: 'Values Vote', description: 'Vote on company values.', icon: Vote, color: 'from-indigo-600 to-violet-600', category: 'Team Cohesion', isTeam: true },
  { id: 'time', title: 'The Time Machine', description: 'Connect over history.', icon: Archive, color: 'from-slate-500 to-gray-600', category: 'Team Cohesion', isTeam: true },
  { id: 'aliens', title: 'First Contact', description: 'Explain Earth to aliens.', icon: Rocket, color: 'from-green-400 to-emerald-600', category: 'Team Cohesion', isTeam: true },
  { id: 'zombie', title: 'Survival Plan', description: 'Assign zombie apocalypse roles.', icon: AlertTriangle, color: 'from-stone-400 to-stone-600', category: 'Team Cohesion', isTeam: true },
  { id: 'praise', title: 'Warm Fuzzies', description: 'Gratitude circle prompts.', icon: Heart, color: 'from-rose-300 to-rose-500', category: 'Team Cohesion', isTeam: true },
  { id: 'awards', title: 'Superlatives', description: 'Office awards voting.', icon: Trophy, color: 'from-amber-400 to-yellow-600', category: 'Team Cohesion', isTeam: true },
  { id: 'interview', title: 'Hot Seat', description: 'Fun interview simulator.', icon: UserPlus, color: 'from-blue-500 to-blue-700', category: 'Team Cohesion', isTeam: true },
  { id: 'celeb', title: 'Casting Call', description: 'Who plays you in the movie?', icon: Star, color: 'from-fuchsia-400 to-purple-600', category: 'Team Cohesion', isTeam: true },

  // 3. Creativity & Collaboration
  { id: 'whiteboard', title: 'Collab Whiteboard', description: 'Draw concepts together.', icon: PenTool, color: 'from-purple-500 to-indigo-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'caption', title: 'Caption This', description: 'Write funny captions.', icon: MessageSquare, color: 'from-yellow-500 to-amber-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'story', title: 'Story Chain', description: 'Write a story one sentence at a time.', icon: FileQuestion, color: 'from-cyan-500 to-blue-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'charades', title: 'Emoji Charades', description: 'Guess the phrase.', icon: Smile, color: 'from-yellow-400 to-orange-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'swag', title: 'Design Swag', description: 'Draw company t-shirt.', icon: Palette, color: 'from-fuchsia-500 to-pink-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'pitch', title: 'Pitch It', description: 'Sell a ridiculous product.', icon: Zap, color: 'from-blue-500 to-cyan-500', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'mashup', title: 'Film Fusion', description: 'Pitch a movie crossover.', icon: Film, color: 'from-pink-400 to-pink-600', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'draw', title: 'Blind Sketch', description: 'Draw with constraints.', icon: PenTool, color: 'from-purple-900 to-purple-700', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'translator', title: 'Bad Translator', description: 'Guess the garbled quote.', icon: Globe, color: 'from-orange-400 to-orange-600', category: 'Creativity & Collaboration', isTeam: true },
  { id: 'review', title: 'Review Rot', description: 'Guess the product from the bad review.', icon: Star, color: 'from-red-800 to-red-600', category: 'Creativity & Collaboration', isTeam: true },

  // 4. Energy & Focus
  { id: 'focus', title: 'Focus Finder', description: 'Find hidden objects.', icon: Search, color: 'from-red-500 to-orange-500', category: 'Energy & Focus', isTeam: true },
  { id: 'trivia', title: 'Team Trivia', description: '50+ Admin selected questions.', icon: Zap, color: 'from-yellow-500 to-amber-500', category: 'Energy & Focus', isTeam: true },
  { id: 'price', title: 'Price is Right', description: 'Guess the price.', icon: DollarSign, color: 'from-green-500 to-emerald-500', category: 'Energy & Focus', isTeam: true },
  { id: 'debate', title: 'Debate Club', description: 'Low-stakes arguments.', icon: MessageSquare, color: 'from-rose-500 to-red-500', category: 'Energy & Focus', isTeam: true },
  { id: 'slowmo', title: 'Slow Mo Race', description: 'Move slowly.', icon: Clock, color: 'from-slate-500 to-slate-700', category: 'Energy & Focus', isTeam: true },
  { id: 'scavenger', title: 'Scavenger Hunt', description: 'Find items fast.', icon: Search, color: 'from-emerald-600 to-teal-700', category: 'Energy & Focus', isTeam: true },
  { id: 'yoga', title: 'Desk Yoga', description: 'Quick stretches.', icon: Activity, color: 'from-teal-700 to-teal-900', category: 'Energy & Focus', isTeam: true },
  { id: 'breath', title: 'Box Breath', description: 'Collective calm.', icon: Wind, color: 'from-sky-700 to-sky-900', category: 'Energy & Focus', isTeam: true },
  { id: 'type', title: 'Speed Type', description: 'Typing race.', icon: Zap, color: 'from-blue-800 to-blue-900', category: 'Energy & Focus', isTeam: true },
  { id: 'mandela', title: 'Mandela Effect', description: 'False memory quiz.', icon: Brain, color: 'from-fuchsia-800 to-fuchsia-600', category: 'Energy & Focus', isTeam: true },

  // 5. HR Utilities
  { id: 'leaderboard', title: 'Global Leaderboard', description: 'Track team scores.', icon: List, color: 'from-yellow-600 to-orange-700', category: 'HR Utilities' },
  { id: 'revealer', title: 'Team Revealer', description: 'Cyber-style sorting.', icon: Rocket, color: 'from-cyan-500 to-blue-600', category: 'HR Utilities', isTeam: true },
  { id: 'raffle', title: 'Raffle Engine', description: 'Prize giveaways.', icon: Grid, color: 'from-violet-500 to-indigo-600', category: 'HR Utilities', isTeam: true },
  { id: 'talent', title: 'Scoreboard', description: 'Talent show judging.', icon: Trophy, color: 'from-green-500 to-emerald-600', category: 'HR Utilities', isTeam: true },
  { id: 'sound', title: 'Soundboard', description: 'Meeting SFX.', icon: Volume2, color: 'from-zinc-500 to-zinc-700', category: 'HR Utilities', isTeam: true },
  { id: 'riddle', title: 'Brain Teasers', description: 'Solve riddles.', icon: Brain, color: 'from-violet-400 to-violet-600', category: 'HR Utilities', isTeam: true },
  { id: 'opinion', title: 'Hot Takes', description: 'Unpopular opinions.', icon: Flame, color: 'from-orange-500 to-red-600', category: 'HR Utilities', isTeam: true },
  { id: 'mystery', title: 'Mystery Object', description: 'Guess the object.', icon: HelpCircle, color: 'from-emerald-400 to-emerald-600', category: 'HR Utilities', isTeam: true },
  { id: 'nhie', title: 'Never Have I Ever', description: 'Workplace edition.', icon: Hand, color: 'from-rose-400 to-rose-600', category: 'HR Utilities', isTeam: true },
  { id: 'poll', title: 'Live Poll', description: 'Show of hands.', icon: BarChart, color: 'from-blue-400 to-blue-600', category: 'HR Utilities', isTeam: true }
];

const CATEGORIES: GameCategory[] = ['Rapid Icebreakers', 'Team Cohesion', 'Creativity & Collaboration', 'Energy & Focus', 'HR Utilities'];

import { DollarSign, Vote, BarChart, AlertTriangle } from 'lucide-react'; 

const AboutMe: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <div className="flex flex-col h-full bg-slate-950 overflow-y-auto">
    <div className="relative w-full max-w-4xl mx-auto p-8 pt-16">
        <button onClick={onBack} className="absolute top-6 left-6 text-slate-500 hover:text-white font-bold uppercase tracking-widest text-xs flex items-center gap-2">
            <ArrowLeft size={14}/> Back to Dashboard
        </button>
        
        <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
            <div className="w-40 h-40 shrink-0 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center border-4 border-white/10 overflow-hidden shadow-2xl">
                <Zap size={80} className="text-white" />
            </div>
            <div>
                <h1 className="text-5xl font-black mb-2 text-white font-['Rajdhani']">AMP GLITCH</h1>
                <h2 className="text-cyan-400 font-bold tracking-[0.2em] uppercase mb-6">The Ultimate Engagement Suite</h2>
                <div className="flex gap-4">
                    <span className="bg-slate-800 text-slate-300 px-4 py-2 rounded text-sm font-bold">50+ Tools</span>
                    <span className="bg-slate-800 text-slate-300 px-4 py-2 rounded text-sm font-bold">Enterprise Ready</span>
                    <span className="bg-slate-800 text-slate-300 px-4 py-2 rounded text-sm font-bold">Privacy Focused</span>
                </div>
            </div>
        </div>

        <div className="space-y-6 text-slate-300 leading-relaxed text-lg border-l-4 border-slate-800 pl-8">
            <p>
                <strong>AMP Glitch</strong> is designed to disrupt the mundane. Built for forward-thinking HR leaders, Scrum Masters, and Facilitators, this suite combines psychology-backed icebreakers with high-energy gamification to sync teams instantly.
            </p>
            <p>
                Whether you are running a remote town hall, a design sprint, or a Friday social, AMP Glitch provides the spark needed to ignite connection. 
            </p>
            <p>
               We believe that engagement isn't about forced fun—it's about creating micro-moments of interaction that break down barriers. From rapid-fire polls to collaborative creative challenges, every tool in this suite is optimized for speed, impact, and ease of use.
            </p>
            <p>
               <strong>Zero Setup. Zero Friction. Maximum Impact.</strong>
            </p>
        </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);
  const [showDeveloper, setShowDeveloper] = useState(false);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);

  // Check storage for prior acceptance
  useEffect(() => {
      const hasAccepted = localStorage.getItem('hr-nexus-disclaimer');
      if(hasAccepted === 'true') setDisclaimerAccepted(true);
  }, []);

  const handleAcceptDisclaimer = () => {
      localStorage.setItem('hr-nexus-disclaimer', 'true');
      setDisclaimerAccepted(true);
  };

  const incrementPlayCount = (id: string) => {
      const current = parseInt(localStorage.getItem(`plays-${id}`) || '0');
      localStorage.setItem(`plays-${id}`, (current + 1).toString());
      setActiveGame(id);
  };

  const renderContent = () => {
    if (showDeveloper) return <AboutDeveloper onBack={() => setShowDeveloper(false)} />;
    if (showAbout) return <AboutMe onBack={() => setShowAbout(false)} />;
    
    if (activeGame) {
        switch (activeGame) {
            // Utilities
            case 'leaderboard': return <Leaderboard onBack={() => setActiveGame(null)} />;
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
            case 'values': return <TeamSync mode="values" onBack={() => setActiveGame(null)} />;
            case 'scramble': return <TeamSync mode="scramble" onBack={() => setActiveGame(null)} />;
            case 'poll': return <TeamSync mode="values" onBack={() => setActiveGame(null)} />; // Reuse values vote engine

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
            case 'mandela': return <MandelaEffect onBack={() => setActiveGame(null)} />;
            case 'review': return <ReviewRot onBack={() => setActiveGame(null)} />;
            
            // Activity Decks
            case 'gif': return <ActivityDeck mode="gif" onBack={() => setActiveGame(null)} />;
            case 'debate': return <ActivityDeck mode="debate" onBack={() => setActiveGame(null)} />;
            case 'common': return <ActivityDeck mode="common" onBack={() => setActiveGame(null)} />;
            case 'pitch': return <ActivityDeck mode="pitch" onBack={() => setActiveGame(null)} />;
            case 'aliens': return <ActivityDeck mode="aliens" onBack={() => setActiveGame(null)} />;
            case 'zombie': return <ActivityDeck mode="zombie" onBack={() => setActiveGame(null)} />;
            case 'bucket': return <ActivityDeck mode="bucket" onBack={() => setActiveGame(null)} />;
            case 'awards': return <ActivityDeck mode="awards" onBack={() => setActiveGame(null)} />;
            case 'mashup': return <ActivityDeck mode="mashup" onBack={() => setActiveGame(null)} />;
            case 'praise': return <ActivityDeck mode="praise" onBack={() => setActiveGame(null)} />;
            case 'riddle': return <ActivityDeck mode="riddle" onBack={() => setActiveGame(null)} />;
            case 'opinion': return <ActivityDeck mode="opinion" onBack={() => setActiveGame(null)} />;
            case 'roulette': return <ActivityDeck mode="roulette" onBack={() => setActiveGame(null)} />;
            case 'rather': return <ActivityDeck mode="rather" onBack={() => setActiveGame(null)} />;
            case 'interview': return <ActivityDeck mode="interview" onBack={() => setActiveGame(null)} />;
            case 'celeb': return <ActivityDeck mode="celeb" onBack={() => setActiveGame(null)} />;
            case 'mystery': return <ActivityDeck mode="mystery" onBack={() => setActiveGame(null)} />;
            case 'translator': return <ActivityDeck mode="translator" onBack={() => setActiveGame(null)} />;
            case 'nhie': return <ActivityDeck mode="nhie" onBack={() => setActiveGame(null)} />;
            
            // Mini Challenges
            case 'caption': return <MiniChallenge mode="caption" onBack={() => setActiveGame(null)} />;
            case 'slowmo': return <MiniChallenge mode="slowmo" onBack={() => setActiveGame(null)} />;
            case 'scavenger': return <MiniChallenge mode="scavenger" onBack={() => setActiveGame(null)} />;
            case 'yoga': return <MiniChallenge mode="yoga" onBack={() => setActiveGame(null)} />;
            case 'draw': return <MiniChallenge mode="draw" onBack={() => setActiveGame(null)} />;
            case 'type': return <MiniChallenge mode="type" onBack={() => setActiveGame(null)} />;
            case 'breath': return <MiniChallenge mode="breath" onBack={() => setActiveGame(null)} />;

            default: return null;
        }
    }

    if (!disclaimerAccepted) {
        return <Disclaimer onAccept={handleAcceptDisclaimer} />;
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
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white font-['Rajdhani']">AMP GLITCH</h1>
                        </div>
                        <p className="text-slate-400 text-sm md:text-base max-w-xl">
                            The Ultimate Engagement Suite.
                        </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                         <div className="flex gap-4">
                             <button onClick={() => setShowAbout(true)} className="text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-white transition-colors">About App</button>
                             <button onClick={() => setShowDeveloper(true)} className="text-xs font-bold text-cyan-500 uppercase tracking-widest hover:text-white transition-colors">Creator</button>
                         </div>
                         <div className="text-green-500 font-mono text-sm">SYSTEM OPTIMIZED</div>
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