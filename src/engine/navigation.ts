import { useCallback, useEffect, useState } from 'react';
import type { DeckPosition, SceneDefinition } from './types';

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function parseHash(scenes: SceneDefinition[]): DeckPosition {
  const [sceneText, stepText] = window.location.hash.replace('#/', '').split('/');
  const scene = clamp((Number(sceneText) || 1) - 1, 0, scenes.length - 1);
  const step = clamp(Number(stepText) || 0, 0, scenes[scene].steps - 1);
  return { scene, step };
}

function writeHash(position: DeckPosition): void {
  window.history.replaceState(null, '', `#/${position.scene + 1}/${position.step}`);
}

export interface DeckNavigation {
  position: DeckPosition;
  replayCount: number;
  next: () => void;
  previous: () => void;
  goToScene: (scene: number) => void;
  goToStart: () => void;
  goToEnd: () => void;
  replayScene: () => void;
}

export function useDeckNavigation(scenes: SceneDefinition[]): DeckNavigation {
  const [position, setPosition] = useState<DeckPosition>(() => parseHash(scenes));
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => writeHash(position), [position]);

  const next = useCallback(() => {
    setPosition((current) => {
      if (current.step < scenes[current.scene].steps - 1) {
        return { scene: current.scene, step: current.step + 1 };
      }
      if (current.scene < scenes.length - 1) {
        return { scene: current.scene + 1, step: 0 };
      }
      return current;
    });
  }, [scenes]);

  const previous = useCallback(() => {
    setPosition((current) => {
      if (current.step > 0) {
        return { scene: current.scene, step: current.step - 1 };
      }
      if (current.scene > 0) {
        const scene = current.scene - 1;
        return { scene, step: scenes[scene].steps - 1 };
      }
      return current;
    });
  }, [scenes]);

  const goToScene = useCallback(
    (scene: number) => {
      if (scene < 0 || scene >= scenes.length) return;
      setPosition({ scene, step: 0 });
    },
    [scenes],
  );

  const goToStart = useCallback(() => setPosition({ scene: 0, step: 0 }), []);

  const goToEnd = useCallback(() => {
    const scene = scenes.length - 1;
    setPosition({ scene, step: scenes[scene].steps - 1 });
  }, [scenes]);

  const replayScene = useCallback(() => {
    setPosition((current) => ({ scene: current.scene, step: 0 }));
    setReplayCount((count) => count + 1);
  }, []);

  return { position, replayCount, next, previous, goToScene, goToStart, goToEnd, replayScene };
}
