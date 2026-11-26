import { useEffect } from 'react';
import type { DeckNavigation } from './navigation';

interface DeckKeyOptions {
  navigation: DeckNavigation;
  sceneCount: number;
  toggleHelp: () => void;
}

const NEXT_KEYS = ['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'];
const PREVIOUS_KEYS = ['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'];

function toggleFullscreen(): void {
  if (document.fullscreenElement) {
    void document.exitFullscreen();
    return;
  }
  void document.documentElement.requestFullscreen();
}

export function useDeckKeys({ navigation, sceneCount, toggleHelp }: DeckKeyOptions): void {
  const { next, previous, goToScene, goToStart, goToEnd, replayScene } = navigation;

  useEffect(() => {
    const handleKey = (key: string): boolean => {
      if (NEXT_KEYS.includes(key)) next();
      else if (PREVIOUS_KEYS.includes(key)) previous();
      else if (key === 'Home') goToStart();
      else if (key === 'End') goToEnd();
      else if (key === 'r' || key === 'R') replayScene();
      else if (key === 'f' || key === 'F') toggleFullscreen();
      else if (key === 'h' || key === 'H' || key === '?') toggleHelp();
      else if (/^[1-9]$/.test(key) && Number(key) <= sceneCount) goToScene(Number(key) - 1);
      else return false;
      return true;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey) return;
      if (handleKey(event.key)) event.preventDefault();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [next, previous, goToScene, goToStart, goToEnd, replayScene, sceneCount, toggleHelp]);
}
