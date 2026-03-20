import { useState, useEffect } from 'react';

/**
 * A custom hook that smoothly interpolates a number from its previous value to a new end value.
 * Perfect for financial dashboards to make balance changes feel premium.
 */
export function useAnimatedValue(endValue, duration = 800) {
  const [currentValue, setCurrentValue] = useState(endValue);

  useEffect(() => {
    let startTimestamp = null;
    let animationFrame;
    const startValue = currentValue;

    // If the value hasn't changed, don't animate
    if (startValue === endValue) return;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out Quint func for a snappy but smooth slowdown
      const easeOutQuint = 1 - Math.pow(1 - progress, 5);
      
      const nextValue = startValue + (endValue - startValue) * easeOutQuint;
      setCurrentValue(nextValue);

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      } else {
        setCurrentValue(endValue); // ensure exact finish
      }
    };

    animationFrame = window.requestAnimationFrame(step);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [endValue, duration]);

  return currentValue;
}
