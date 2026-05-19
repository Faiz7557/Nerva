import { useProgressStore } from '../store/progressStore';

export const useProgress = () => {
  const { fiturUnlocked, progressFitur, bookmarks,
          toggleBookmark, updateProgress } = useProgressStore();

  const isUnlocked = (fitur) => fiturUnlocked[fitur] ?? false;
  const getProgress = (fitur) => progressFitur[fitur] ?? 0;
  const isBookmarked = (id) => bookmarks.includes(id);

  return { isUnlocked, getProgress, isBookmarked, 
           toggleBookmark, updateProgress };
};
