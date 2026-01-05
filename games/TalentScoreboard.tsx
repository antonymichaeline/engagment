import React, { useState } from 'react';
import { ArrowLeft, Trophy, Edit2, Check, HelpCircle } from 'lucide-react';
import { ScoredTeam } from '../types';
import confetti from 'canvas-confetti';
import HelpModal from '../components/HelpModal';

const TalentScoreboard: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [setupMode, setSetupMode] = useState(true);
  const [teams, setTeams] = useState<ScoredTeam[]>([]);
  const [rawTeams, setRawTeams] = useState("Singers\nDancers\nMagicians");
  const [judgeCount, setJudgeCount] = useState(3);
  const [showHelp, setShowHelp] = useState(false);
  
  const [activeTeamIdx, setActiveTeamIdx] = useState<number | null>(null);
  const [currentScores, setCurrentScores] = useState<number[]>([]);
  const [showWinner, setShowWinner] = useState(false);

  const init = () => {
    const t = rawTeams.split('\n').filter(x => x.trim()).map(n => ({ name: n.trim(), roundScores: [], totalScore: 0 }));
    setTeams(t);
    setSetupMode(false);
    setCurrentScores(new Array(judgeCount).fill(0));
  };

  const updateScore = (judgeIdx: number, score: number) => {
    const newScores = [...currentScores];
    newScores[judgeIdx] = score;
    setCurrentScores(newScores);
  };

  const submitRound = () => {
    if (activeTeamIdx === null) return;
    const roundTotal = currentScores.reduce((a, b) => a + b, 0);
    
    const newTeams = [...teams];
    newTeams[activeTeamIdx].roundScores.push(roundTotal);
    newTeams[activeTeamIdx].totalScore += roundTotal;
    
    setTeams(newTeams);
    setActiveTeamIdx(null);
    setCurrentScores(new Array(judgeCount).fill(0));
  };

  const getWinner = () => {
      const sorted = [...teams].sort((a,b) => b.totalScore - a.totalScore);
      return sorted[0];
  }

  const revealWinner = () => {
      setShowWinner(true);
      confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
  }

  return (
    <div className="h-full bg-zinc-950 flex flex-col text-white font-sans overflow-hidden relative">
      <HelpModal 
        isOpen={showHelp} 
        onClose={() => setShowHelp(false)}
        title="Talent Scoreboard"
        instructions={`1. Setup: Enter the names of the teams/performers and select how many judges you have.\n\n2. Perform: When a team finishes their act, select their name from the dropdown.\n\n3. Score: Ask each judge for their score (1-10) and click the corresponding buttons.\n\n4. Submit: Click 'Submit Score' to lock it in. The leaderboard updates automatically.`}
      />
      <div className="bg-zinc-900 border-b border-zinc-800 p-4 flex justify-between items-center shadow-md z-10">
        <button onClick={onBack} className="flex items-center text-zinc-400 hover:text-white font-bold text-sm"><ArrowLeft size={16} className="mr-2"/> DASHBOARD</button>
        <div className="font-['Rajdhani'] font-black text-2xl tracking-wider text-green-400">TALENT<span className="text-white">SCOREBOARD</span></div>
        <div className="flex gap-2">
             <button onClick={() => setShowHelp(true)} className="text-zinc-500 hover:text-white mr-2"><HelpCircle /></button>
            <button onClick={revealWinner} className="border border-yellow-500 text-yellow-500 px-4 py-1 rounded-full text-xs font-bold hover:bg-yellow-500 hover:text-black transition-colors">🏆 FINAL WINNER</button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-6 relative">
          {setupMode ? (
              <div className="max-w-md mx-auto mt-20 bg-zinc-900 p-8 rounded-xl border border-zinc-800">
                  <h2 className="text-xl font-bold mb-4 font-['Rajdhani'] text-green-400">EVENT SETUP</h2>
                  <textarea value={rawTeams} onChange={e => setRawTeams(e.target.value)} className="w-full bg-black border border-zinc-700 p-3 rounded h-32 text-sm mb-4" placeholder="Teams..."></textarea>
                  <div className="mb-6">
                      <label className="text-xs text-zinc-500 block mb-1">JUDGES</label>
                      <input type="number" min="1" max="5" value={judgeCount} onChange={e => setJudgeCount(parseInt(e.target.value))} className="w-full bg-black border border-zinc-700 p-2 rounded"/>
                  </div>
                  <button onClick={init} className="w-full bg-green-500 text-black font-bold py-3 rounded font-['Rajdhani'] text-lg">START EVENT</button>
              </div>
          ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
                  
                  {/* Left: Leaderboard */}
                  <div className="bg-zinc-900/80 rounded-xl border border-zinc-800 p-4 flex flex-col overflow-hidden">
                      <h3 className="text-zinc-500 font-bold text-xs mb-4 uppercase tracking-wider">Live Rankings</h3>
                      <div className="flex-1 overflow-y-auto space-y-2">
                          {[...teams].sort((a,b) => b.totalScore - a.totalScore).map((t, i) => (
                              <div key={i} className="bg-black/40 p-4 rounded border border-zinc-800 flex items-center justify-between">
                                  <div className="flex items-center gap-4">
                                      <div className="font-['Rajdhani'] font-bold text-2xl text-zinc-600 w-8">{i+1}</div>
                                      <div>
                                          <div className="font-bold">{t.name}</div>
                                          <div className="flex gap-1 mt-1">
                                              {t.roundScores.map((s, ri) => (
                                                  <span key={ri} className="text-[10px] bg-zinc-800 px-1 rounded text-zinc-400">R{ri+1}: {s}</span>
                                              ))}
                                          </div>
                                      </div>
                                  </div>
                                  <div className="font-['Rajdhani'] text-3xl font-bold text-green-400">{t.totalScore}</div>
                              </div>
                          ))}
                      </div>
                  </div>

                  {/* Right: Scoring Pad */}
                  <div className="lg:col-span-2 bg-zinc-900/80 rounded-xl border border-zinc-800 p-8 flex flex-col">
                      <h3 className="text-zinc-500 font-bold text-xs mb-6 uppercase tracking-wider">Judge Console</h3>
                      
                      <div className="mb-8">
                          <label className="text-xs text-zinc-500 mb-2 block">PERFORMING TEAM</label>
                          <select 
                            className="w-full bg-black border border-zinc-700 p-4 text-xl font-bold rounded text-white focus:outline-none focus:border-green-500"
                            onChange={(e) => setActiveTeamIdx(e.target.value ? parseInt(e.target.value) : null)}
                            value={activeTeamIdx === null ? "" : activeTeamIdx}
                          >
                              <option value="">-- SELECT TEAM --</option>
                              {teams.map((t, i) => <option key={i} value={i}>{t.name}</option>)}
                          </select>
                      </div>

                      {activeTeamIdx !== null && (
                          <div className="flex-1 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                              {currentScores.map((score, idx) => (
                                  <div key={idx} className="bg-black/30 p-4 rounded border border-zinc-800">
                                      <div className="text-xs text-zinc-500 mb-2 font-bold">JUDGE {idx + 1}</div>
                                      <div className="flex gap-2 justify-between">
                                          {[1,2,3,4,5,6,7,8,9,10].map(num => (
                                              <button 
                                                key={num}
                                                onClick={() => updateScore(idx, num)}
                                                className={`flex-1 h-10 rounded font-bold transition-all ${score === num ? 'bg-green-500 text-black scale-105 shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}
                                              >
                                                  {num}
                                              </button>
                                          ))}
                                      </div>
                                  </div>
                              ))}
                              
                              <div className="mt-auto pt-6 border-t border-zinc-800 flex justify-between items-center">
                                  <div className="text-4xl font-['Rajdhani'] font-black text-white">
                                      TOTAL: <span className="text-green-400">{currentScores.reduce((a,b)=>a+b,0)}</span>
                                  </div>
                                  <button onClick={submitRound} className="bg-green-600 hover:bg-green-500 text-black px-8 py-3 rounded font-bold uppercase tracking-widest transition-colors">
                                      Submit Score
                                  </button>
                              </div>
                          </div>
                      )}

                      {activeTeamIdx === null && (
                          <div className="flex-1 flex items-center justify-center text-zinc-700 font-['Rajdhani'] text-2xl uppercase font-bold">
                              Select a team to begin scoring
                          </div>
                      )}
                  </div>
              </div>
          )}
      </div>

      {showWinner && (
          <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur flex items-center justify-center p-10">
              <div className="text-center animate-in zoom-in duration-500">
                  <div className="text-6xl mb-4">🏆</div>
                  <div className="text-zinc-500 font-['Rajdhani'] text-2xl tracking-[0.5em] mb-4">GRAND CHAMPION</div>
                  <div className="text-6xl md:text-8xl font-black font-['Rajdhani'] text-yellow-400 drop-shadow-[0_0_30px_rgba(234,179,8,0.5)] mb-12">
                      {getWinner()?.name || "TBD"}
                  </div>
                  <button onClick={() => setShowWinner(false)} className="text-zinc-500 hover:text-white underline">Close Overlay</button>
              </div>
          </div>
      )}
    </div>
  );
};

export default TalentScoreboard;