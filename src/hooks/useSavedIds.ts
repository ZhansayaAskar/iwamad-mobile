import { useState, useEffect, useCallback } from 'react';
import { loadSavedIds, storeSavedIds } from '../lib/savedStorage';

export function useSavedIds() {
  const [savedIds, setSavedIds] = useState<number[]>([]);

  useEffect(() => {
    loadSavedIds().then(setSavedIds);
  }, []);

  const toggleSaved = useCallback((id: number) => {
    const isSaved = savedIds.includes(id);
    const next = isSaved
      ? savedIds.filter((savedId) => savedId !== id)
      : [...savedIds, id];
    
    setSavedIds(next);
    storeSavedIds(next);
  }, [savedIds]);

  return { savedIds, toggleSaved };
}