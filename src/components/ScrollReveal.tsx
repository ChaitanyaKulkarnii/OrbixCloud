import { useEffect, useRef, useState, ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  threshold?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  threshold = 0.1,
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If IntersectionObserver is not available, reveal immediately
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold,
        // Negative bottom margin ensures user scrolls to it before it reveals
        rootMargin: "0px 0px -70px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const getAnimationClasses = () => {
    if (isVisible) {
      return "opacity-100 translate-x-0 translate-y-0 filter-none";
    }

    switch (direction) {
      case "up":
        return "opacity-0 translate-y-8 blur-[1px]";
      case "down":
        return "opacity-0 -translate-y-8 blur-[1px]";
      case "left":
        return "opacity-0 translate-x-8 blur-[1px]";
      case "right":
        return "opacity-0 -translate-x-8 blur-[1px]";
      case "none":
        return "opacity-0";
    }
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: "750ms",
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={`transition-all will-change-[opacity,transform] ${getAnimationClasses()} ${className}`}
    >
      {children}
    </div>
  );
}
