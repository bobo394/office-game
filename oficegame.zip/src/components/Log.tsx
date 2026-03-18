import React from 'react';
import { Terminal, Clock } from 'lucide-react';

interface LogProps {
  log: string[];
}

export const Log: React.FC<LogProps> = ({ log }) => {
  return (
    <div className="mt-8 bg-slate-900 border border-slate-700 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-3">
        <Terminal className="w-5 h-5 text-blue-400" />
        <h3 className="text-white font-bold uppercase tracking-widest text-sm">System Log</h3>
      </div>
      <div className="space-y-3 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
        {log.map((entry, index) => (
          <div 
            key={index} 
            className="flex items-start gap-3 group"
          >
            <Clock className="w-4 h-4 text-slate-600 mt-1 flex-shrink-0 group-hover:text-blue-500 transition-colors" />
            <span className="text-sm font-mono text-slate-400 leading-relaxed group-first:text-blue-200 transition-colors">
              {entry}
            </span>
          </div>
        ))}
        {log.length === 0 && (
          <span className="text-xs text-slate-600 italic">No logs available...</span>
        )}
      </div>
    </div>
  );
};
