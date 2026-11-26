import { useCallback, useEffect, useRef, useState } from 'react';
import { Stage } from './stage';
import { useDeckNavigation } from './navigation';
import { useDeckKeys } from './use-deck-keys';
import type { SceneDefinition } from './types';

const IDLE_HIDE_MS = 2600;

function useIdleChrome(): boolean {
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    let timer = window.setTimeout(() => setIsIdle(true), IDLE_HIDE_MS);
    const wake = () => {
      setIsIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIsIdle(true), IDLE_HIDE_MS);
    };
    window.addEventListener('mousemove', wake);
    window.addEventListener('keydown', wake);
    window.addEventListener('touchstart', wake, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('mousemove', wake);
      window.removeEventListener('keydown', wake);
      window.removeEventListener('touchstart', wake);
    };
  }, []);

  return isIdle;
}

function HelpOverlay({ onClose, sceneCount }: { onClose: () => void; sceneCount: number }) {
  return (
    <div className="help" onClick={onClose} role="dialog" aria-label="Atalhos de teclado">
      <div className="help__panel">
        <h3>Atalhos da Apresentação</h3>
        <dl>
          <dt>→ / Espaço / Toque</dt>
          <dd>Avançar passo</dd>
          <dt>← / Backspace</dt>
          <dd>Voltar passo</dd>
          <dt>1 – {Math.min(sceneCount, 9)}</dt>
          <dd>Ir direto para a cena</dd>
          <dt>R</dt>
          <dd>Repetir cena atual</dd>
          <dt>F</dt>
          <dd>Tela cheia</dd>
          <dt>Home / End</dt>
          <dd>Início / fim</dd>
          <dt>H</dt>
          <dd>Fechar esta ajuda</dd>
        </dl>
      </div>
    </div>
  );
}

export function Deck({ scenes }: { scenes: SceneDefinition[] }) {
  const navigation = useDeckNavigation(scenes);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const isIdle = useIdleChrome();
  const toggleHelp = useCallback(() => setIsHelpOpen((open) => !open), []);
  useDeckKeys({ navigation, sceneCount: scenes.length, toggleHelp });

  const { position, replayCount, goToScene, next, previous } = navigation;
  const scene = scenes[position.scene];
  const SceneComponent = scene.Component;

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const dx = endX - startX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else previous();
    }
  };

  const onStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('nav, button, a, .help')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width * 0.25) previous();
    else next();
  };

  return (
    <div
      className={isIdle ? 'deck is-idle' : 'deck'}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onClick={onStageClick}
    >
      <Stage>
        <div className="scene" key={`${scene.id}-${replayCount}`}>
          <SceneComponent step={position.step} />
        </div>
      </Stage>

      <nav className="progress" aria-label="Progresso dos slides">
        <button type="button" className="progress__nav" onClick={previous} aria-label="Anterior" title="Anterior (←)">
          ‹
        </button>
        {scenes.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={index === position.scene ? 'progress__dot is-active' : 'progress__dot'}
            onClick={() => goToScene(index)}
            title={`${index + 1}. ${item.title}`}
            aria-label={`${index + 1}. ${item.title}`}
          />
        ))}
        <button type="button" className="progress__nav" onClick={next} aria-label="Avançar" title="Avançar (→)">
          ›
        </button>
        <span className="progress__label">
          {position.scene + 1}/{scenes.length} · {scene.title}
        </span>
      </nav>

      {isHelpOpen && <HelpOverlay onClose={toggleHelp} sceneCount={scenes.length} />}
    </div>
  );
}
