import React from 'react';
import { cn } from '../utils/cn';
import { Briefcase, Zap, DollarSign, Brain } from 'lucide-react';

interface StatsProps {
  productivity: number;
  stress: number;
  money: number;
  level: number;
}

export const Stats: React.FC<StatsProps> = ({ productivity, stress, money, level }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-700">
      <StatCard 
        icon={<Briefcase className="w-5 h-5 text-blue-400" />} 
        label="Productivity" 
        value={Math.floor(productivity)} 
      />
      <StatCard 
        icon={<Brain className={cn("w-5 h-5", stress > 80 ? "text-red-500 animate-pulse" : "text-purple-400")} />} 
        label="Stress" 
        value={`${Math.floor(stress)}%`} 
        progress={stress}
        progressColor={stress > 80 ? "bg-red-500" : "bg-purple-500"}
      />
      <StatCard 
        icon={<DollarSign className="w-5 h-5 text-green-400" />} 
        label="Earnings" 
        value={`$${money.toFixed(2)}`} 
      />
      <StatCard 
        icon={<Zap className="w-5 h-5 text-yellow-400" />} 
        label="Rank" 
        value={`Level ${level}`} 
      />
    </div>
  );
};

const StatCard = ({ icon, label, value, progress, progressColor }: any) => (
  <div className="flex flex-col gap-1 p-3 bg-slate-800 rounded-lg border border-slate-700/50">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</span>
    </div>
    <div className="text-xl font-bold">{value}</div>
    {progress !== undefined && (
      <div className="w-full h-1.5 bg-slate-700 rounded-full mt-1 overflow-hidden">
        <div 
          className={cn("h-full transition-all duration-500", progressColor)} 
          style={{ width: `${progress}%` }}
        />
      </div>
    )}
  </div>
);
