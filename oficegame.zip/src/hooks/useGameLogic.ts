import { useState, useEffect, useCallback } from 'react';

export interface GameState {
  productivity: number;
  totalProductivity: number;
  stress: number;
  money: number;
  workSpeed: number;
  stressReduction: number;
  autoWork: number;
  level: number;
  log: string[];
}

export const useGameLogic = () => {
  const [state, setState] = useState<GameState>({
    productivity: 0,
    totalProductivity: 0,
    stress: 0,
    money: 0,
    workSpeed: 1,
    stressReduction: 0.5,
    autoWork: 0,
    level: 1,
    log: ['Welcome to the office. Try to look busy.'],
  });

  const addLog = useCallback((msg: string) => {
    setState((prev) => ({
      ...prev,
      log: [msg, ...prev.log].slice(0, 5),
    }));
  }, []);

  const doWork = useCallback(() => {
    if (state.stress >= 100) {
      addLog("You're too stressed to work! Take a break.");
      return;
    }
    
    setState((prev) => ({
      ...prev,
      productivity: prev.productivity + prev.workSpeed,
      totalProductivity: prev.totalProductivity + prev.workSpeed,
      stress: Math.min(100, prev.stress + 2),
      money: prev.money + (prev.workSpeed * 0.5),
    }));
  }, [state.stress, state.workSpeed, addLog]);

  const procrastinate = useCallback(() => {
    setState((prev) => ({
      ...prev,
      stress: Math.max(0, prev.stress - (prev.stressReduction * 5)),
    }));
  }, []);

  const buyUpgrade = useCallback((cost: number, type: string) => {
    setState((prev) => {
      if (prev.money < cost) return prev;
      
      const newState = { ...prev, money: prev.money - cost };
      
      switch (type) {
        case 'speed':
          newState.workSpeed += 1;
          addLog('Upgraded keyboard! Typing speed increased.');
          break;
        case 'stress':
          newState.stressReduction += 0.5;
          addLog('Got a better chair. Stress reduction improved.');
          break;
        case 'auto':
          newState.autoWork += 0.5;
          addLog('Installed a macro. Passive productivity enabled.');
          break;
      }
      
      return newState;
    });
  }, [addLog]);

  // Game loop for passive stats
  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => {
        let newStress = prev.stress;
        let newProductivity = prev.productivity;
        let newMoney = prev.money;

        // Passive stress reduction
        newStress = Math.max(0, newStress - prev.stressReduction);

        // Auto work
        if (prev.autoWork > 0 && prev.stress < 90) {
          newProductivity += prev.autoWork;
          newMoney += (prev.autoWork * 0.5);
          newStress = Math.min(100, newStress + (prev.autoWork * 0.1));
        }

        return {
          ...prev,
          stress: newStress,
          productivity: newProductivity,
          money: newMoney,
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Level up logic
  useEffect(() => {
    if (state.totalProductivity >= state.level * 100) {
      setState(prev => ({ ...prev, level: prev.level + 1 }));
      addLog(`Promoted to Level ${state.level + 1}! Your salary increased.`);
    }
  }, [state.totalProductivity, state.level, addLog]);

  return {
    state,
    doWork,
    procrastinate,
    buyUpgrade,
  };
};
