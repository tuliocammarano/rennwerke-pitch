import type { ComponentType } from 'react';

export interface SceneProps {
  step: number;
}

export interface SceneDefinition {
  id: string;
  title: string;
  steps: number;
  Component: ComponentType<SceneProps>;
}

export interface DeckPosition {
  scene: number;
  step: number;
}
