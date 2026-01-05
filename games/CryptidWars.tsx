import React, { useState, useEffect } from 'react';
import { ArrowLeft, Swords, RefreshCw, Zap, HelpCircle } from 'lucide-react';
import HelpModal from '../components/HelpModal';

const CryptidWars: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [p1, setP1] = useState("Monday Mornings");
  const [p2, setP2] = useState("Broken Coffee Machine");
  const [hp1, setHp1] = useState(100);
  const [hp2, setHp2] = useState(100);
  const [log, setLog] = useState<string[]>([]);
  const [battling, setBattling] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  const attack = () => {
    if (hp1 <= 0 || hp2 <= 0) return;

    const turn = Math.random() > 0.5 ? 1 : 2;
    const dmg = Math.floor(Math.random() * 25) + 5;
    const crit = Math.random() > 0.8;
    const finalDmg = crit ? dmg * 2 : dmg;

    if (turn === 1) {
        setHp2(h => Math.max(0, h - finalDmg));
        setLog(l => [`${p1} attacks! ${crit ? 'CRITICAL HIT!' : ''} Deals ${finalDmg} DMG.`, ...l]);
    } else {
        setHp1(h => Math.max(0, h - finalDmg));
        setLog(l => [`${p2} attacks! ${crit ? 'CRITICAL HIT!' : ''} Deals ${finalDmg} DMG.`, ...l]);
    }
  };

  useEffect(() => {
    if(!battling) return;
    if (hp1 <= 0) { setWinner(p2); setBattling(false); }
    else if (hp2 <= 0) { setWinner(p1); setBattling(false); }
    else {
        const timer = setTimeout(attack, 800);
        return () => clearTimeout(timer);
    }
  }, [hp1, hp2, battling]);

  const startBattle = () => {
      setHp1(100);
      setHp2(100);
      setLog([]);
      setWinner(null);
      setBattling(true);
  };

  return (
    <div className="h-full bg-black flex flex-col font-mono text-green-500 p-4 overflow-hidden relative">
      <HelpModal 
        isOpen={showHelp} 
        onClose={() => setShowHelp(false)}
        title="Cryptid Wars"
        instructions={`1. Enter Names: Type two names, concepts, or departments into the left and right boxes (e.g. 'Engineering' vs 'Sales').\n\n2. Fight: Click 'FIGHT'. The system simulates an RNG (Random Number Generator) turn-based battle.\n\n3. Win: Watch the HP bars drop until one is defeated. Purely random fun.`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 pointer-events-none bg-[length:100%_4px,6px_100%]"></div>
      
      <div className="flex justify-between items-center mb-8 border-b-2 border-green-700 pb-4 z-30">
        <button onClick={onBack} className="hover:text-white flex items-center uppercase font-bold"><ArrowLeft size={16} className="mr-2"/> EJECT_GAME</button>
        <h1 className="text-xl md:text-2xl font-bold uppercase tracking-widest flex items-center"><Swords className="mr-2"/> CRYPTID WARS v1.0</h1>
        <button onClick={() => setShowHelp(true)} className="hover:text-white"><HelpCircle /></button>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-8 z-30">
          
          {/* Battle Stage */}
          <div className="flex-1 border-2 border-green-800 p-8 rounded bg-green-950/10 flex flex-col justify-between relative">
              
              {/* Player 1 */}
              <div className="mb-12">
                  <div className="flex justify-between items-end mb-2">
                    <input value={p1} onChange={e => setP1(e.target.value)} className="bg-transparent text-xl font-bold text-green-400 border-none focus:outline-none uppercase w-2/3" />
                    <span className="text-xs">LVL 99</span>
                  </div>
                  <div className="w-full h-6 border-2 border-green-700 p-1">
                      <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${hp1}%` }}></div>
                  </div>
              </div>

              {/* Player 2 */}
              <div className="text-right mt-12">
                  <div className="flex justify-between items-end mb-2 flex-row-reverse">
                    <input value={p2} onChange={e => setP2(e.target.value)} className="bg-transparent text-xl font-bold text-green-400 border-none focus:outline-none uppercase w-2/3 text-right" />
                    <span className="text-xs">LVL 99</span>
                  </div>
                  <div className="w-full h-6 border-2 border-green-700 p-1 flex justify-end">
                      <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${hp2}%` }}></div>
                  </div>
              </div>

              {/* Winner Overlay */}
              {winner && (
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                      <div className="text-center animate-bounce">
                          <div className="text-4xl text-yellow-400 font-bold mb-4">VICTORY</div>
                          <div className="text-2xl text-white uppercase">{winner} wins!</div>
                          <button onClick={startBattle} className="mt-8 px-6 py-2 bg-green-700 text-black font-bold hover:bg-green-500"><RefreshCw className="inline mr-2"/> REMATCH</button>
                      </div>
                  </div>
              )}
          </div>

          {/* Controls & Log */}
          <div className="w-full md:w-80 flex flex-col gap-4">
              <button 
                onClick={startBattle} 
                disabled={battling}
                className="w-full py-4 bg-green-700 text-black font-bold text-xl uppercase hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed border-b-4 border-green-900 active:border-b-0 active:translate-y-1 transition-all"
              >
                  {battling ? 'FIGHTING...' : 'FIGHT'}
              </button>

              <div className="flex-1 border-2 border-green-800 bg-black p-4 font-mono text-xs overflow-y-auto h-48 md:h-auto">
                  {log.map((entry, i) => (
                      <div key={i} className="mb-2 border-b border-green-900 pb-1">> {entry}</div>
                  ))}
                  {log.length === 0 && <div className="text-green-800 text-center mt-10">INSERT COIN TO START</div>}
              </div>
          </div>
      </div>
    </div>
  );
};

export default CryptidWars;