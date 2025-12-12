import { useCallback, useState } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number;
  start?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}

/**
 * Hook pour animer un compteur de start à end
 * @param end - Valeur finale du compteur
 * @param duration - Durée de l'animation en ms (défaut: 2000)
 * @param start - Valeur initiale (défaut: 0)
 * @param decimals - Nombre de décimales (défaut: 0)
 * @param suffix - Suffixe à ajouter (ex: "€", "%")
 * @param prefix - Préfixe à ajouter (ex: "+", "-")
 */
export function useCountUp({
  end,
  duration = 2000,
  start = 0,
  decimals = 0,
  suffix = '',
  prefix = '',
}: UseCountUpOptions) {
  const [count, setCount] = useState(start);
  const [hasStarted, setHasStarted] = useState(false);

  const startAnimation = useCallback(() => {
    if (hasStarted) return;
    
    setHasStarted(true);
    const startTime = Date.now();
    const range = end - start;

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-out cubic)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = start + range * easeOut;

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, end, start, duration]);

  const formattedValue = `${prefix}${count.toFixed(decimals)}${suffix}`;

  return { value: formattedValue, startAnimation, hasStarted };
}
