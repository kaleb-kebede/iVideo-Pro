import { VideoSettings, Idea, ProductionPackage } from '../services/ai';

export interface VideoHistory {
  id: string;
  userId: string;
  topic: string;
  settings: VideoSettings;
  chosenIdea: Idea;
  productionPackage: ProductionPackage;
  createdAt: string;
}

export function saveHistory(userId: string, history: Omit<VideoHistory, 'id' | 'createdAt' | 'userId'>) {
  try {
    const existing = getHistories(userId);
    const newHistory: VideoHistory = {
      ...history,
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15),
      userId,
      createdAt: new Date().toISOString(),
    };
    
    const updated = [newHistory, ...existing];
    localStorage.setItem(`ivideo_history_${userId}`, JSON.stringify(updated));
    return newHistory;
  } catch (err) {
    console.error('Failed to save history:', err);
  }
}

export function getHistories(userId: string): VideoHistory[] {
  try {
    const data = localStorage.getItem(`ivideo_history_${userId}`);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error('Failed to get histories:', err);
    return [];
  }
}

export function deleteHistory(userId: string, id: string) {
  try {
    const existing = getHistories(userId);
    const updated = existing.filter(h => h.id !== id);
    localStorage.setItem(`ivideo_history_${userId}`, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to delete history:', err);
  }
}
