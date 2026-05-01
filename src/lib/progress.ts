const PROGRESS_KEY = 'quiz_quest_progress';

export interface ProgressData {
  unlockedModules: number[]; // Array of module IDs that are unlocked
  completedModules: number[]; // Array of module IDs that are completed
}

const defaultProgress: ProgressData = {
  unlockedModules: [1], // Module 1 is unlocked by default
  completedModules: [],
};

export const getProgress = (): ProgressData => {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load progress from localStorage', error);
  }
  return defaultProgress;
};

export const saveProgress = (progress: ProgressData): void => {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to save progress to localStorage', error);
  }
};

export const unlockModule = (moduleId: number): void => {
  const progress = getProgress();
  if (!progress.unlockedModules.includes(moduleId)) {
    progress.unlockedModules.push(moduleId);
    saveProgress(progress);
  }
};

export const completeModule = (moduleId: number): void => {
  const progress = getProgress();
  if (!progress.completedModules.includes(moduleId)) {
    progress.completedModules.push(moduleId);
    // Automatically unlock the next module
    if (!progress.unlockedModules.includes(moduleId + 1) && moduleId < 15) {
      progress.unlockedModules.push(moduleId + 1);
    }
    saveProgress(progress);
  }
};

export const isModuleUnlocked = (moduleId: number): boolean => {
  const progress = getProgress();
  return progress.unlockedModules.includes(moduleId);
};

export const isModuleCompleted = (moduleId: number): boolean => {
  const progress = getProgress();
  return progress.completedModules.includes(moduleId);
};

export const resetProgress = (): void => {
  saveProgress(defaultProgress);
};
