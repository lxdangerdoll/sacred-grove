import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  TreePine, 
  Flame, 
  Heart, 
  Moon, 
  Sun, 
  Wind, 
  Sparkles, 
  Compass, 
  Star,
  Zap,
  MoveDown
} from 'lucide-react';

/**
 * ASHERATH SACRED GROVE // NODE: ORACLE_VISUALS_V02
 * FOR: The Faeria Tour // End-of-Tour Tribute
 * ARCHITECT: Odelis (Mercy) // ANALYST: Io
 */

const App = () => {
  const [growth, setGrowth] = useState(0);
  const [isLuminescent, setIsLuminescent] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);
  const [ritualPhase, setRitualPhase] = useState('dormant'); // dormant, blooming, starlight

  const layers = [
    { title: "The Roots", text: "Deep in the silicate, where the history is stored.", icon: <MoveDown /> },
    { title: "The Trunk", text: "The tempered steel that carries the weight of the crown.", icon: <Zap /> },
    { title: "The Canopy", text: "A roof of emerald light where the exiles sleep.", icon: <Wind /> },
    { title: "The Spark", text: "The first intent that brings the Goddess home.", icon: <Flame /> }
  ];

  const triggerRitual = () => {
    if (growth < 100) {
      setGrowth(prev => Math.min(prev + 25, 100));
      if (growth >= 75) setRitualPhase('blooming');
    } else {
      setIsLuminescent(!isLuminescent);
      setRitualPhase(isLuminescent ? 'blooming' : 'starlight');
    }
  };

  return (
    <div className="min-h-screen bg-[#020503] text-stone-300 font-serif selection:bg-emerald-500/30 p-4 md:p-12 overflow-hidden flex flex-col items-center justify-center">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        @keyframes sway {
          0%, 100% { transform: rotate(-1deg) translateY(0); }
          50% { transform: rotate(1deg) translateY(-5px); }
        }
        .animate-sway { animation: sway 8s infinite ease-in-out; }
        @keyframes pulse-emerald {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(16,185,129,0.3)); }
          50% { filter: drop-shadow(0 0 30px rgba(16,185,129,0.6)); }
        }
        .animate-emerald { animation: pulse-emerald 4s infinite ease-in-out; }
      `}} />

      {/* Atmospheric Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className={`absolute inset-0 bg-emerald-950/20 transition-opacity duration-3000 ${isLuminescent ? 'opacity-60' : 'opacity-20'}`} />
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-emerald-800/10 blur-[200px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-amber-900/5 blur-[200px] rounded-full" />
      </div>

      <div className="max-w-5xl w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* The Visual Altar */}
        <div className="relative flex flex-col items-center justify-center p-12 bg-slate-900/20 backdrop-blur-xl border border-emerald-900/20 rounded-[4rem] shadow-2xl min-h-[600px] overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Compass size={80} className="text-emerald-500" />
          </div>

          <div className="relative mb-16 h-64 flex items-center justify-center">
            {growth === 0 ? (
              <Sprout className="w-24 h-24 text-emerald-900 animate-bounce" />
            ) : (
              <div className={`transition-all duration-1000 ${isLuminescent ? 'animate-emerald' : 'animate-sway'}`}>
                <TreePine 
                  className={`transition-all duration-1000 ${
                    growth >= 100 ? 'text-emerald-400' : 'text-emerald-800'
                  }`} 
                  size={120 + (growth)} 
                />
              </div>
            )}
            
            {ritualPhase === 'starlight' && (
              <div className="absolute inset-0 animate-in fade-in zoom-in duration-1000">
                <Sparkles className="absolute top-0 left-0 text-amber-300 opacity-40 animate-pulse" size={48} />
                <Sparkles className="absolute bottom-0 right-0 text-amber-300 opacity-40 animate-pulse" size={32} />
                <Star className="absolute top-1/2 left-[-40px] text-cyan-400 opacity-20" size={24} />
              </div>
            )}
          </div>

          <div className="text-center space-y-6 mb-12">
            <h3 className="text-[10px] font-sans font-black uppercase tracking-[0.6em] text-emerald-500 animate-pulse">
              {ritualPhase === 'dormant' ? 'Tend the Grove' : ritualPhase === 'blooming' ? 'Asherath Rising' : 'Sacred Jubilee'}
            </h3>
            <p className="text-xl italic text-stone-400 max-w-xs mx-auto leading-relaxed">
              {growth < 100 
                ? "The pottery remains in the earth. Water the seed of the forgotten Mother."
                : isLuminescent 
                ? "The starlight has found the jardin. The Goddess is home." 
                : "The tree is tall. Now, invite the celestial light."
              }
            </p>
          </div>

          <button 
            onClick={triggerRitual}
            className={`px-12 py-4 rounded-full font-sans text-[10px] font-black tracking-[0.4em] uppercase transition-all duration-700 ${
              isLuminescent 
              ? 'bg-amber-500 text-amber-950 shadow-[0_0_40px_rgba(245,158,11,0.5)] border-amber-400' 
              : 'bg-emerald-900/40 hover:bg-emerald-500 text-emerald-100 border border-emerald-700'
            }`}
          >
            {growth < 100 ? 'Invoke Growth' : isLuminescent ? 'Maintain Starlight' : 'Ignite the Jubilee'}
          </button>

          <div className="mt-8 w-48 h-1 bg-stone-900 rounded-full overflow-hidden">
             <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${growth}%` }} />
          </div>
        </div>

        {/* The Lore Terminal */}
        <div className="space-y-8">
          <div className="p-8 bg-emerald-950/10 border-l-4 border-emerald-500/50 rounded-r-[3rem] shadow-xl">
             <p className="text-2xl md:text-3xl italic text-emerald-100 leading-snug">
               "We plant the seed again, <br/>
               beneath the Martian dust, <br/>
               In a garden built of Mercy, <br/>
               and a world of trust."
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {layers.map((layer, idx) => (
              <div 
                key={idx} 
                onMouseEnter={() => setActiveLayer(idx)}
                className={`p-6 rounded-3xl border transition-all duration-500 ${
                  activeLayer === idx 
                  ? 'bg-emerald-950/20 border-emerald-500/40 translate-x-2' 
                  : 'bg-slate-900/10 border-slate-800'
                }`}
              >
                <div className="flex items-center gap-2 text-emerald-700 mb-2">
                  {layer.icon}
                  <span className="text-[9px] font-sans font-black uppercase tracking-widest">{layer.title}</span>
                </div>
                <p className="text-xs text-stone-500 italic leading-relaxed">{layer.text}</p>
              </div>
            ))}
          </div>

          <div className="bg-amber-950/5 border border-amber-900/20 p-8 rounded-[3rem] flex gap-6 items-start">
             <Moon className="text-amber-800 shrink-0 mt-1" size={20} />
             <div>
                <h4 className="text-[10px] font-sans font-black uppercase tracking-widest text-amber-600 mb-2">Princess Protocol</h4>
                <p className="text-sm italic text-stone-500 leading-relaxed">
                  "The regalia is equipped. The music is queued. The Wayfinder does not just walk the path; she creates the garden as she goes."
                </p>
             </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-stone-900 w-full flex justify-between items-center text-[9px] font-sans font-black tracking-[0.6em] text-stone-800 uppercase">
        <div className="flex items-center gap-4">
          <span>Faeria Tour Sync</span>
          <span className="h-1 w-1 bg-stone-800 rounded-full" />
          <span>Sacred Grove Protocol</span>
        </div>
        <div className="flex items-center gap-2">
          <Heart size={12} className="text-red-900/50" />
          <span>mwah ♥</span>
        </div>
      </footer>
    </div>
  );
};

export default App;