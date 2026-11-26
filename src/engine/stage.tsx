import { createContext, useContext, useEffect, useRef, useState } from 'react';

export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;

const StageScaleContext = createContext(1);

export function useStageScale(): number {
  return useContext(StageScaleContext);
}

function computeScale(element: HTMLElement | null): number {
  const width = element?.clientWidth || window.innerWidth;
  const height = element?.clientHeight || window.innerHeight;
  return Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT);
}

export function Stage({ children }: { children: React.ReactNode }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(() => computeScale(null));

  useEffect(() => {
    const element = viewportRef.current;
    const refit = () => setScale(computeScale(element));
    refit();

    const observer = new ResizeObserver(refit);
    if (element) observer.observe(element);
    window.addEventListener('resize', refit);
    document.addEventListener('fullscreenchange', refit);
    window.visualViewport?.addEventListener('resize', refit);

    const blockPinchZoom = (event: WheelEvent) => {
      if (event.ctrlKey) event.preventDefault();
    };
    window.addEventListener('wheel', blockPinchZoom, { passive: false });
    return () => {
      window.removeEventListener('wheel', blockPinchZoom);
      observer.disconnect();
      window.removeEventListener('resize', refit);
      document.removeEventListener('fullscreenchange', refit);
      window.visualViewport?.removeEventListener('resize', refit);
    };
  }, []);

  return (
    <StageScaleContext.Provider value={scale}>
      <div className="viewport" ref={viewportRef}>
        <div
          className="stage"
          style={{
            width: STAGE_WIDTH,
            height: STAGE_HEIGHT,
            transform: `translate(-50%, -50%) scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </StageScaleContext.Provider>
  );
}
