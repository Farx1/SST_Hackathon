import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  threshold?: number;
  triggerOnce?: boolean;
}

/**
 * Hook pour détecter quand un élément devient visible dans le viewport
 * @param threshold - Pourcentage de visibilité requis (0-1, défaut: 0.3)
 * @param triggerOnce - Si true, ne se déclenche qu'une seule fois (défaut: true)
 */
export function useInView<T extends HTMLElement>({
  threshold = 0.3,
  triggerOnce = true,
}: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);
  const hasTriggered = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting;
        
        if (inView && (!triggerOnce || !hasTriggered.current)) {
          setIsInView(true);
          hasTriggered.current = true;
        } else if (!triggerOnce && !inView) {
          setIsInView(false);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, triggerOnce]);

  return { ref, isInView };
}
