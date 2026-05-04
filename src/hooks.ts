import { useEffect } from 'react';

export function useSlideControls(
  step: number,
  maxSteps: number,
  setStep: (step: number | ((s: number) => number)) => void,
  onNext: () => void,
  onPrev: () => void
) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore key events if user is interacting with an input/textarea
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (step < maxSteps) {
          setStep((s) => s + 1);
        } else {
          onNext();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (step > 0) {
          setStep((s) => s - 1);
        } else {
          onPrev();
        }
      }
    };

    const handleClick = (e: MouseEvent) => {
      // Ignore clicks on buttons or links to allow internal slide interactivity
      const target = e.target as HTMLElement;
      if (target.closest('button') || target.closest('a')) return;

      if (e.button === 0) {
        // Left click
        if (step < maxSteps) {
          setStep((s) => s + 1);
        } else {
          onNext();
        }
      } else if (e.button === 2) {
        // Right click
        if (step > 0) {
          setStep((s) => s - 1);
        } else {
          onPrev();
        }
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleClick);
    window.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [step, maxSteps, setStep, onNext, onPrev]);
}

export interface SlideProps {
  onNext: () => void;
  onPrev: () => void;
}
