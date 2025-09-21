import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadProgress, saveProgress } from '../utils/storage.js';

/**
 * Shape:
 * {
 *   [moduleId]: {
 *     stepsCompleted: { [index]: true },
 *     quiz: { completed: boolean, score: number, total: number }
 *   }
 * }
 */
const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    setProgress(loadProgress() || {});
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const api = useMemo(() => ({
    progress,
    initModule: (moduleId) => {
      setProgress(prev => prev[moduleId] ? prev : {
        ...prev,
        [moduleId]: { stepsCompleted: {}, quiz: { completed: false, score: 0, total: 0 } }
      });
    },
    toggleStep: (moduleId, index, isDone) => {
      setProgress(prev => {
        const mod = prev[moduleId] || { stepsCompleted: {}, quiz: { completed: false, score: 0, total: 0 } };
        return {
          ...prev,
          [moduleId]: {
            ...mod,
            stepsCompleted: { ...mod.stepsCompleted, [index]: isDone }
          }
        };
      });
    },
    setQuizResult: (moduleId, score, total) => {
      setProgress(prev => {
        const mod = prev[moduleId] || { stepsCompleted: {}, quiz: { completed: false, score: 0, total: 0 } };
        return {
          ...prev,
          [moduleId]: {
            ...mod,
            quiz: { completed: true, score, total }
          }
        };
      });
    },
    resetModule: (moduleId) => {
      setProgress(prev => {
        const copy = { ...prev };
        delete copy[moduleId];
        return copy;
      });
    },
    getModulePercent: (moduleId, totalSteps) => {
      const mod = progress[moduleId];
      if (!mod) return 0;
      const completedSteps = Object.values(mod.stepsCompleted || {}).filter(Boolean).length;
      const unitsDone = completedSteps + (mod.quiz?.completed ? 1 : 0);
      const unitsTotal = totalSteps + 1; // +1 for quiz
      return Math.round((unitsDone / unitsTotal) * 100);
    }
  }), [progress]);

  return (
    <ProgressContext.Provider value={api}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
