import { useEffect, useRef } from "react";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useInView<T extends Element>(
  callback: (isInView: boolean) => void,
  options: UseInViewOptions = {},
) {
  const ref = useRef<T>(null);
  const { threshold = 0.15, rootMargin = "0px", once = true } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          callback(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          callback(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [callback, threshold, rootMargin, once]);

  return ref;
}
