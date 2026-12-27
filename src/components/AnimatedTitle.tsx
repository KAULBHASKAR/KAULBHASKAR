import React, { useEffect, useRef, useState } from "react";

interface AnimatedTitleProps {
  title: string;
  containerClass?: string;
}

const AnimatedTitle: React.FC<AnimatedTitleProps> = ({
  title,
  containerClass = "",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        // Triggers when top of element reaches 85% down the viewport
        rootMargin: "0px 0px -15% 0px",
        threshold: 0,
      }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [title]);

  let wordCounter = 0;

  return (
    <div ref={containerRef} className={`animated-title ${containerClass}`}>
      <style>{`
        .animated-title .animated-word {
          display: inline-block;
          opacity: 0;
          transform: translate3d(10px, 51px, -60px) rotateY(60deg) rotateX(-40deg);
          transform-origin: 50% 50% -150px;
          transition:
            opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94),
            transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transition-delay: calc(var(--word-index, 0) * 20ms);
          will-change: opacity, transform;
        }
        .animated-title.is-visible .animated-word {
          opacity: 1;
          transform: translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg);
        }
      `}</style>

      {title.split("<br />").map((line, index) => (
        <div
          key={index}
          className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3"
          style={{ overflow: "hidden" }}
        >
          {line.split(" ").map((word, i) => {
            const currentWordIndex = wordCounter++;
            return (
              <span
                key={i}
                className="animated-word"
                style={{ "--word-index": currentWordIndex } as React.CSSProperties}
                dangerouslySetInnerHTML={{ __html: word }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default AnimatedTitle;
