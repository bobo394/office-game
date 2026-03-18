import React from 'react';
import { ShoppingCart, MousePointer2, Coffee, Zap, Info } from 'lucide-react';
import { cn } from '../utils/cn';

interface UpgradeItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  type: 'speed' | 'stress' | 'auto';
  icon: React.ReactNode;
}

interface UpgradesProps {
  money: number;
  onBuy: (cost: number, type: string) => void;
  currentLevel: number;
}

const UPGRADES: UpgradeItem[] = [
  {
    id: 'kb-1',
    name: 'Mechanical Keyboard',
    description: 'Typing sounds better, work goes faster.',
    cost: 50,
    type: 'speed',
    icon: <MousePointer2 className="w-5 h-5 text-blue-400" />
  },
  {
    id: 'coffee-1',
    name: 'Espresso Machine',
    description: 'Work automatically while you shake from caffeine.',
    cost: 150,
    type: 'auto',
    icon: <Coffee className="w-5 h-5 text-orange-400" />
  },
  {
    id: 'chair-1',
    name: 'Ergonomic Chair',
    description: 'Reduce stress by 50% more effectively.',
    cost: 300,
    type: 'stress',
    icon: <Zap className="w-5 h-5 text-purple-400" />
  },
  {
    id: 'script-1',
    name: 'Auto-Responder Bot',
    description: 'Passive productivity increases.',
    cost: 600,
    type: 'auto',
    icon: <Zap className="w-5 h-5 text-yellow-400" />
  }
];

export const Upgrades: React.FC<UpgradesProps> = ({ money, onBuy }) => {
  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-3">
        <ShoppingCart className="w-5 h-5 text-slate-400" />
        <h3 className="text-white font-bold uppercase tracking-widest text-sm">Corporate Store</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-800">
        {UPGRADES.map((upgrade) => (
          <div 
            key={upgrade.id}
            className="p-6 flex flex-col gap-4 hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
                {upgrade.icon}
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white">{upgrade.name}</h4>
                <div className="text-xs text-green-500 font-bold mt-1">${upgrade.cost}</div>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed min-h-[32px]">
              {upgrade.description}
            </p>

            <button
              onClick={() => onBuy(upgrade.cost, upgrade.type)}
              disabled={money < upgrade.cost}
              className={cn(
                "w-full py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-wider border",
                money >= upgrade.cost 
                  ? "bg-blue-600 border-blue-500 text-white hover:bg-blue-500 active:scale-95" 
                  : "bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed opacity-50"
              )}
            >
              Buy Upgrade
            </button>
          </div>
        ))}
      </div>

      <div className="bg-slate-800/50 px-6 py-3 flex items-center gap-2">
        <Info className="w-4 h-4 text-blue-400" />
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">
          Upgrades increase productivity per click or passive gains.
        </span>
      </div>
    </div>
  );
};
