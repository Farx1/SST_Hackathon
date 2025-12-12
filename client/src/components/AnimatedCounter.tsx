import { useEffect } from 'react';
import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

/**
 * Composant de compteur animé qui se déclenche au scroll
 */
export function AnimatedCounter({
  end,
  duration = 2000,
  decimals = 0,
  suffix = '',
  prefix = '',
  className = '',
}: AnimatedCounterProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.5 });
  const { value, startAnimation, hasStarted } = useCountUp({
    end,
    duration,
    decimals,
    suffix,
    prefix,
  });

  useEffect(() => {
    if (isInView && !hasStarted) {
      startAnimation();
    }
  }, [isInView, hasStarted, startAnimation]);

  return (
    <div ref={ref} className={className}>
      {value}
    </div>
  );
}
