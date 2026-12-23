import React from "react";

export function useTypewriter(
  phrases: string[],
  target: React.RefObject<HTMLElement | null>,
): string {
  const [text, setText] = React.useState("");

  React.useEffect(() => {
    const element = target.current;
    if (!element || !phrases.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: number | undefined;

    const tick = () => {
      const current = phrases[phraseIdx] ?? "";

      if (!deleting) {
        charIdx += 1;
        setText(current.slice(0, charIdx));

        if (charIdx >= current.length) {
          deleting = true;
          timer = window.setTimeout(tick, 2200);
          return;
        }

        timer = window.setTimeout(tick, 65 + Math.random() * 55);
      } else {
        charIdx -= 1;
        setText(current.slice(0, charIdx));

        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          timer = window.setTimeout(tick, 350);
          return;
        }

        timer = window.setTimeout(tick, 32);
      }
    };

    const sync = () => {
      window.clearTimeout(timer);
      if (reducedMotion.matches) {
        setText(phrases[0]);
        phraseIdx = 0;
        charIdx = phrases[0].length;
        deleting = true;
      } else if (visible && !document.hidden) {
        timer = window.setTimeout(tick, 0);
      }
    };

    setText("");
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [phrases, target]);

  return text;
}
