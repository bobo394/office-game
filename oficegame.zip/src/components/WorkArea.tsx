import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MousePointer2, Coffee, Ghost, Monitor, Plus, Check, Trash2 } from 'lucide-react';
import { cn } from '../utils/cn';

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

interface WorkAreaProps {
  onWork: () => void;
  onProcrastinate: () => void;
  stress: number;
}

export const WorkArea: React.FC<WorkAreaProps> = ({ onWork, onProcrastinate, stress }) => {
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number }[]>([]);
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Delete old emails', completed: false },
    { id: 2, text: 'Fix spreadsheet bug', completed: true },
  ]);
  const [newTask, setNewTask] = useState('');

  const handleWork = (e: React.MouseEvent) => {
    onWork();
    const newClick = { id: Date.now(), x: e.clientX, y: e.clientY };
    setClicks((prev) => [...prev, newClick]);
    setTimeout(() => {
      setClicks((prev) => prev.filter((c) => c.id !== newClick.id));
    }, 1000);
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    onWork(); // Completing a task gives work XP
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 mt-8 h-full min-h-[450px]">
      {/* Main Work Station */}
      <div className="flex-1 bg-slate-900 border border-slate-700 rounded-3xl p-8 relative overflow-hidden group">
        <div className="absolute top-4 right-4 text-xs font-mono text-slate-500 uppercase tracking-widest">
          Workstation 01 // Busy.exe
        </div>
        
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWork}
            disabled={stress >= 100}
            className={cn(
              "relative w-48 h-48 rounded-full flex flex-col items-center justify-center gap-2 shadow-[0_0_50px_rgba(59,130,246,0.3)] transition-all border-4 border-slate-800/50",
              stress >= 100 ? "bg-slate-800 opacity-50 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500"
            )}
          >
            <Monitor className="w-12 h-12 text-white" />
            <span className="font-black text-white uppercase tracking-tighter">DO WORK</span>
          </motion.button>

          <div className="text-center">
            <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">Work Status</h3>
            <p className="text-slate-400 max-w-xs mx-auto text-sm leading-relaxed italic opacity-70">
              "Working hard or hardly working? The boss is watching..."
            </p>
          </div>
        </div>

        {/* Floating click animations */}
        <AnimatePresence>
          {clicks.map((click) => (
            <motion.div
              key={click.id}
              initial={{ opacity: 1, y: -20, scale: 0.5 }}
              animate={{ opacity: 0, y: -150, scale: 1.5 }}
              exit={{ opacity: 0 }}
              className="fixed pointer-events-none text-blue-400 font-bold text-xl z-[100] flex items-center gap-1"
              style={{ left: click.x, top: click.y }}
            >
              <MousePointer2 className="w-4 h-4" />
              <span>+1 XP</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Side Area */}
      <div className="w-full md:w-80 flex flex-col gap-4">
        {/* Procrastination Area */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-6">
          <div className="text-center">
            <h3 className="font-bold text-white mb-1 uppercase text-sm tracking-widest">Break Area</h3>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">Lower Stress</p>
          </div>
          
          <div className="flex flex-col w-full gap-3">
            <ProcrastinateButton 
              icon={<Coffee className="w-4 h-4" />} 
              label="Coffee Break" 
              onClick={onProcrastinate} 
              color="bg-orange-600/20 border border-orange-500/50 text-orange-400 hover:bg-orange-600/30"
            />
            <ProcrastinateButton 
              icon={<Ghost className="w-4 h-4" />} 
              label="Doomscroll" 
              onClick={onProcrastinate} 
              color="bg-purple-600/20 border border-purple-500/50 text-purple-400 hover:bg-purple-600/30"
            />
          </div>
        </div>

        {/* Real Task List (Useful part!) */}
        <div className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl p-6 flex flex-col">
          <h4 className="text-[10px] font-black text-slate-500 mb-4 uppercase tracking-[0.3em]">Real Tasks</h4>
          
          <div className="flex-1 space-y-3 mb-4 max-h-[250px] overflow-y-auto custom-scrollbar pr-2">
            {tasks.map(task => (
              <div key={task.id} className="group flex items-center gap-2 text-sm">
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={cn(
                    "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                    task.completed ? "bg-green-500 border-green-500 text-white" : "border-slate-700 hover:border-slate-500"
                  )}
                >
                  {task.completed && <Check className="w-3 h-3" />}
                </button>
                <span className={cn(
                  "flex-1 text-slate-300 transition-all",
                  task.completed && "line-through text-slate-600"
                )}>
                  {task.text}
                </span>
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-500 transition-all"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={addTask} className="relative mt-auto">
            <input 
              type="text" 
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add real task..." 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 pl-3 pr-10 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
            />
            <button type="submit" className="absolute right-2 top-1.5 text-slate-500 hover:text-blue-500">
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const ProcrastinateButton = ({ icon, label, onClick, color }: any) => (
  <motion.button
    whileHover={{ x: 5 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white font-medium transition-colors shadow-lg shadow-black/20",
      color
    )}
  >
    {icon}
    <span>{label}</span>
  </motion.button>
);
