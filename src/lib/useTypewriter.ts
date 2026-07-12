import { useEffect, useState } from 'react';

export function useTypewriter(text: string, speed = 34) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    if (!text) return;
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  const skip = () => setCount(text.length);

  return { displayed: text.slice(0, count), done: count >= text.length, skip };
}
