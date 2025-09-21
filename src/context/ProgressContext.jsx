import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadProgress, saveProgress } from '../utils/storage.js';

/**
 * Shape in localStorage:
 * {
 *   [moduleId]: {
 *     stepsCompleted: { [index]: true },
 *     quiz: { completed: boolean, score: number, total: number },
 *     videos: { [videoId]: true } // watched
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
        [moduleId]: {
          stepsCompleted: {},
          quiz: { completed: false, score: 0, total: 0 },
          videos: {}
        }
      });
    },

    toggleStep: (moduleId, index, isDone) => {
      setProgress(prev => {
        const mod = prev[moduleId] || { stepsCompleted: {}, quiz: { completed: false, score: 0, total: 0 }, videos: {} };
        return {
          ...prev,
          [moduleId]: {
            ...mod,
            stepsCompleted: { ...mod.stepsCompleted, [index]: isDone }
          }
        };
      });
    },

    /** Mark a video watched/unwatched for a specific module */
    toggleVideo: (moduleId, videoId, isDone) => {
      setProgress(prev => {
        const mod = prev[moduleId] || { stepsCompleted: {}, quiz: { completed: false, score: 0, total: 0 }, videos: {} };
        return {
          ...prev,
          [moduleId]: {
            ...mod,
            videos: { ...mod.videos, [videoId]: isDone }
          }
        };
      });
    },

    setQuizResult: (moduleId, score, total) => {
      setProgress(prev => {
        const mod = prev[moduleId] || { stepsCompleted: {}, quiz: { completed: false, score: 0, total: 0 }, videos: {} };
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

    /**
     * Overall % for a module = (done steps + quiz + videos) / (totalSteps + 1 + totalVideos)
     * Backward-compatible: if totalVideos is omitted, it behaves like earlier.
     */
    getModulePercent: (moduleId, totalSteps, totalVideos = 0) => {
      const mod = progress[moduleId];
      const quizDone = mod?.quiz?.completed ? 1 : 0;
      const doneSteps = mod ? Object.values(mod.stepsCompleted || {}).filter(Boolean).length : 0;
      const doneVideos = mod ? Object.values(mod.videos || {}).filter(Boolean).length : 0;
      const unitsDone = doneSteps + quizDone + Math.min(doneVideos, totalVideos);
      const unitsTotal = (totalSteps || 0) + 1 + (totalVideos || 0);
      if (unitsTotal <= 0) return 0;
      return Math.round((unitsDone / unitsTotal) * 100);
    }
  }), [progress]);

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
