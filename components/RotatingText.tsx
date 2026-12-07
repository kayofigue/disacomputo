import { useEffect, useState } from 'react';

export const RotatingText = ({ words, className = '' }: { words: string[]; className?: string }) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      setVisible(false);
      timeoutId = setTimeout(() => {
        setIndex(prev => (prev + 1) % words.length);
        setVisible(true);
      }, 280);
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timeoutId);
    };
  }, [words.length]);

  return (
    <span
      className={`inline-block transition-opacity duration-300 ${className}`}
      style={{ opacity: visible ? 1 : 0 }}
    >
      {words[index]}
    </span>
  );
};
