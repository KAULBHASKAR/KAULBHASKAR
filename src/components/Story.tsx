import gsap from "gsap";
import { useRef } from "react";
import type { MouseEvent } from "react";
import Button from "../components/Button";
import { TiLocationArrow } from "react-icons/ti";
import AnimatedTitle from "./AnimatedTitle";

const Story: React.FC = () => {
  const frameRef = useRef<HTMLImageElement>(null);
  // Cache the rect measurements to avoid reading layout on every single pixel shift
  const rectCacheRef = useRef<DOMRect | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLImageElement>) => {
    const { clientX, clientY } = e;
    const element = frameRef.current;
    if (!element) return;

    // 🚀 FIXED: Read the rect once and cache it. Bypasses forced reflow entirely on subsequent shifts!
    if (!rectCacheRef.current) {
      rectCacheRef.current = element.getBoundingClientRect();
    }
    const rect = rectCacheRef.current;

    const xPos = clientX - rect.left;
    const yPos = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((yPos - centerY) / centerY) * -10;
    const rotateY = ((xPos - centerX) / centerX) * 10;

    // Smoothed 3D card tilt animation parameters
    gsap.to(element, {
      duration: 0.3,
      rotateX,
      rotateY,
      transformPerspective: 500,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const element = frameRef.current;
    
    // Reset cache when mouse leaves so it recalculates fresh if the viewport sizes change
    rectCacheRef.current = null;

    if (element) {
      gsap.to(element, {
        duration: 0.4,
        rotateX: 0,
        rotateY: 0,
        ease: "power2.out",
      });
    }
  };

  return (
    <div id="story" className="min-h-dvh w-full overflow-hidden bg-black text-blue-50">
      <div className="flex size-full flex-col items-center py-10 pb-24">
        <div className="relative size-full">
          {/* Image container */}
          <div className="story-img-container relative">
            <div className="story-img-mask">
              <div className="story-img-content">
                <img
                  ref={frameRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseLeave}
                  src="/img/satyendra.webp"
                  alt="Sri KAULBHASKAR Guru Ji - Lineage of Sri Matsyendra Nath"
                  className="size-full object-cover object-center"
                />
              </div>
            </div>

            {/* Overlapping text layout wrapper */}
            <AnimatedTitle
              title="kaulbhaskar guru ji, a hidden master"
              containerClass="absolute top-5 left-0 w-full flex items-start justify-center text-white text-3xl font-bold mix-blend-difference z-20 pointer-events-none"
            />

            <svg
              className="invisible absolute size-0"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <filter id="flt_tag">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
                  <feColorMatrix
                    in="blur"
                    mode="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
                    result="flt_tag"
                  />
                  <feComposite in="SourceGraphic" in2="flt_tag" operator="atop" />
                </filter>
              </defs>
            </svg>
          </div>
        </div>

        {/* Lineage description layout block */}
        <div className="mt-10 flex w-full justify-center md:justify-end md:px-20 px-4">
          <div className="flex flex-col items-center md:items-start max-w-sm">
            <p className="font-circular-web text-lg text-violet-50 text-center md:text-start">
              KAULBHASKAR is from the lineage of Sri Matsyendra Nath (also known as Machendra Nath) ji, a legend of Naths and one of 84 Maha Siddhas.
            </p>
            <p className="mt-5 font-circular-web text-lg text-violet-50 text-center md:text-start">
              KAULBHASKAR, an Elite Architect, is a Metaphysical Strategist for High-Performing Leaders.
            </p>
            <Button
            id="kaulbhaskar-guruji"
            title="Detail Profile Of Kaulbhaskar Guru Ji"
            leftIcon={<TiLocationArrow />}
            containerClass="!bg-yellow-300 hover:!bg-white text-black font-semibold text-lg sm:text-xl transition-all duration-300 w-full sm:w-fit py-3 px-5 rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95"
            onClick={() => window.open("/profile", "_blank")}
          />
            <a 
              href="/profile"
              className="inline-flex items-center gap-2 bg-yellow-300 hover:bg-white text-black px-5 py-2.5 rounded-full text-md font-bold transition-transform active:scale-95 shadow-md"
            >
              Detail Profile <TiLocationArrow className="text-lg" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Story;
