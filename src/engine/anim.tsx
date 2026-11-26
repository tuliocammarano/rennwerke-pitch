import { useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface CountUpOptions {
  from?: number;
  to: number;
  active: boolean;
  duration?: number;
  delay?: number;
}

export function useCountUp({ from = 0, to, active, duration = 1.2, delay = 0 }: CountUpOptions): number {
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!active) {
      setValue(from);
      return;
    }
    const proxy = { value: from };
    const tween = gsap.to(proxy, {
      value: to,
      duration,
      delay,
      ease: 'power2.out',
      onUpdate: () => setValue(proxy.value),
    });
    return () => {
      tween.kill();
    };
  }, [active, from, to, duration, delay]);

  return value;
}

interface CountUpProps extends CountUpOptions {
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export function CountUp({ decimals = 0, prefix = '', suffix = '', ...options }: CountUpProps) {
  const value = useCountUp(options);
  return (
    <>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </>
  );
}

export function SceneHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display">{title}</h2>
    </div>
  );
}

export function visibleClass(base: string, isVisible: boolean): string {
  return isVisible ? `${base} is-visible` : base;
}
