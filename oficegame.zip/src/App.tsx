import { useEffect, useState } from 'react';
import { useGameLogic } from './hooks/useGameLogic';
import { Stats } from './components/Stats';
import { WorkArea } from './components/WorkArea';
import { Upgrades } from './components/Upgrades';
import { Log } from './components/Log';
import { Briefcase, Zap, Sun, Monitor, Settings, Layout, Search, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './utils/cn';

export function App() {
  const { state, doWork, procrastinate, buyUpgrade } = useGameLogic();
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30 selection:text-blue-300">
      <AnimatePresence>
        {showIntro && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Monitor className="w-20 h-20 text-blue-500 mb-6 mx-auto drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]" />
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter uppercase italic">
                Office Life <span className="text-blue-500">Simulator</span>
              </h1>
              <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">
                "Where the work never ends and the coffee is always cold"
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header / Sidebar-like navigation */}
      <header className="fixed top-0 left-0 w-full h-16 bg-slate-900/50 backdrop-blur-xl border-b border-slate-800 z-50 px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Monitor className="w-5 h-5 text-blue-500" />
            <span className="font-bold text-sm tracking-tighter uppercase">WorkDesk <span className="text-slate-500">v2.0</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-4">
            <NavItem icon={<Layout className="w-4 h-4" />} label="Dashboard" active />
            <NavItem icon={<Briefcase className="w-4 h-4" />} label="Projects" />
            <NavItem icon={<Zap className="w-4 h-4" />} label="Goals" />
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 border border-slate-700 rounded-lg text-xs font-mono">
            <Search className="w-3 h-3 text-slate-500" />
            <span className="text-slate-400">Search for excuses...</span>
          </div>
          <div className="relative">
            <Bell className="w-5 h-5 text-slate-400 hover:text-white transition-colors cursor-pointer" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900" />
          </div>
          <Settings className="w-5 h-5 text-slate-400 hover:text-white transition-colors cursor-pointer" />
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 border border-blue-500/50 overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Workstation Control</h2>
              <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest font-medium opacity-60">Status: {state.stress > 80 ? 'CRITICAL STRESS' : 'Nominal Operations'}</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <Sun className="w-4 h-4" />
              <span>9:00 AM - 5:00 PM (LIFETIME)</span>
            </div>
          </div>
          
          <Stats 
            productivity={state.productivity} 
            stress={state.stress} 
            money={state.money} 
            level={state.level} 
          />
        </div>

        <WorkArea 
          onWork={doWork} 
          onProcrastinate={procrastinate} 
          stress={state.stress} 
        />

        <Upgrades 
          money={state.money} 
          onBuy={buyUpgrade} 
          currentLevel={state.level}
        />

        <Log log={state.log} />

        <footer className="mt-12 text-center text-slate-600 text-[10px] uppercase tracking-[0.2em] font-bold">
          © 2024 Corpro-Soft Inc. All rights reserved. No refunds. No breaks. No fun.
        </footer>
      </main>
    </div>
  );
}

const NavItem = ({ icon, label, active = false }: any) => (
  <button className={cn(
    "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all uppercase tracking-wider",
    active ? "bg-blue-600/10 text-blue-500 border border-blue-500/20" : "text-slate-500 hover:text-white hover:bg-slate-800"
  )}>
    {icon}
    <span>{label}</span>
  </button>
);
