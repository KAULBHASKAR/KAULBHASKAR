import React, { useEffect, useRef, useState } from "react";
import Button from "../components/Button";
import { TiLocationArrow } from "react-icons/ti";

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(1);
  const [bgIndex, setBgIndex] = useState<number>(1);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [shouldPreloadNext, setShouldPreloadNext] = useState<boolean>(false);
  const [enableBgVideo, setEnableBgVideo] = useState<boolean>(false);

  const videoFrameRef = useRef<HTMLDivElement | null>(null);
  const currentVideoRef = useRef<HTMLVideoElement | null>(null);
  const nextVideoRef = useRef<HTMLVideoElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const totalVideo = 4;
  const upcomingVideoIndex = (currentIndex % totalVideo) + 1;

  const handleMiniVideoClick = () => {
    if (isTransitioning) return;
    setShouldPreloadNext(true);
    setCurrentIndex(upcomingVideoIndex);
    setIsTransitioning(true);
  };

  // 1. Defer background video download slightly so poster paints instantly as LCP
  useEffect(() => {
    const timer = setTimeout(() => setEnableBgVideo(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (enableBgVideo && bgVideoRef.current) {
      bgVideoRef.current.play().catch(() => {});
    }
  }, [bgIndex, enableBgVideo]);

  // 2. Native rAF-throttled scroll listener replacing GSAP ScrollTrigger
  useEffect(() => {
    let ticking = false;

    const updateClipPath = () => {
      const frame = videoFrameRef.current;
      if (frame) {
        const rect = frame.getBoundingClientRect();
        // Matches GSAP ScrollTrigger: start "center center" -> end "bottom center"
        const progress = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.5)));

        const x1 = (14 * progress).toFixed(2);
        const x2 = (100 - 28 * progress).toFixed(2);
        const x3 = (100 - 10 * progress).toFixed(2);
        const y3 = (100 - 10 * progress).toFixed(2);

        frame.style.clipPath = `polygon(${x1}% 0%, ${x2}% 0%, ${x3}% ${y3}%, 0% 100%)`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateClipPath);
        ticking = true;
      }
    };

    updateClipPath();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // 3. Play transition video when clicked
  useEffect(() => {
    if (isTransitioning && nextVideoRef.current) {
      nextVideoRef.current.play().catch(() => {});
    }
  }, [isTransitioning, currentIndex]);

  const getPosterSrc = (index: number) => `/videos/hero-poster-${index}.webp`;

  return (
    <div className="relative h-screen w-screen overflow-x-hidden bg-black select-none z-0">
      <style>{`
        @keyframes heroExpand {
          from {
            width: 16rem;
            height: 16rem;
            transform: scale(0.95);
          }
          to {
            width: 100%;
            height: 100%;
            transform: scale(1);
          }
        }
        @keyframes heroPopIn {
          from {
            transform: scale(0);
          }
          to {
            transform: scale(1.5);
          }
        }
        .animate-hero-expand {
          animation: heroExpand 1s cubic-bezier(0.42, 0, 0.58, 1) forwards;
        }
        .animate-hero-pop {
          animation: heroPopIn 1.5s cubic-bezier(0.42, 0, 0.58, 1);
        }
      `}</style>

      {/* LAYER 1: Background Video Framework */}
      <div
        id="video-frame"
        ref={videoFrameRef}
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
        className="absolute top-0 left-0 z-10 h-screen w-screen overflow-hidden bg-blue-75 will-change-transform"
      >
        {/* Mini Preview Trigger */}
        <div
          onMouseEnter={() => {
            setShouldPreloadNext(true);
            currentVideoRef.current?.play().catch(() => {});
          }}
          className="mask-clip-path absolute-center absolute z-40 size-64 cursor-pointer overflow-hidden rounded-lg group"
        >
          <div
            onClick={handleMiniVideoClick}
            className="size-full origin-center scale-50 opacity-0 transition-all duration-500 ease-in group-hover:scale-100 group-hover:opacity-100"
          >
            <video
              key={upcomingVideoIndex}
              ref={currentVideoRef}
              poster={getPosterSrc(upcomingVideoIndex)}
              preload={shouldPreloadNext ? "auto" : "none"}
              autoPlay={shouldPreloadNext}
              loop
              muted
              playsInline
              id="current-video"
              className={`size-64 origin-center scale-150 object-cover object-center bg-black ${
                isTransitioning ? "animate-hero-pop" : ""
              }`}
            >
              {shouldPreloadNext && (
                <>
                  <source
                    src={`/videos/hero-bg-${upcomingVideoIndex}.webm`}
                    type="video/webm"
                  />
                  <source
                    src={`/videos/hero-bg-${upcomingVideoIndex}.mp4`}
                    type="video/mp4"
                  />
                </>
              )}
            </video>
          </div>
        </div>

        {/* Transition Video: Mounted only during click transition */}
        {isTransitioning && (
          <video
            key={`next-${currentIndex}`}
            ref={nextVideoRef}
            poster={getPosterSrc(currentIndex)}
            preload="auto"
            loop
            muted
            playsInline
            id="next-video"
            onAnimationEnd={() => {
              setBgIndex(currentIndex);
              setIsTransitioning(false);
            }}
            className="absolute-center absolute z-15 size-64 object-cover animate-hero-expand"
          >
            <source
              src={`/videos/hero-bg-${currentIndex}.webm`}
              type="video/webm"
            />
            <source
              src={`/videos/hero-bg-${currentIndex}.mp4`}
              type="video/mp4"
            />
          </video>
        )}

        {/* Active Background Video */}
        <video
          key={`bg-${bgIndex}`}
          ref={bgVideoRef}
          poster={getPosterSrc(bgIndex)}
          preload={enableBgVideo ? "metadata" : "none"}
          autoPlay={enableBgVideo}
          loop
          muted
          playsInline
          className="absolute left-0 top-0 size-full object-cover"
          onCanPlay={() => {
            if (enableBgVideo) bgVideoRef.current?.play().catch(() => {});
          }}
        >
          {enableBgVideo && (
            <>
              <source src={`/videos/hero-bg-${bgIndex}.webm`} type="video/webm" />
              <source src={`/videos/hero-bg-${bgIndex}.mp4`} type="video/mp4" />
            </>
          )}
        </video>

        <h1 className="special-font hero-heading absolute bottom-5 right-10 z-40 bg-linear-to-r from-green-400 via-red-500 to-indigo-500 bg-clip-text text-transparent pointer-events-none">
          BH<b>as</b>k<b>a</b>r
        </h1>
      </div>

      {/* LAYER 2: Master Floating Interactive Typography Overlay */}
      <div className="absolute left-0 top-0 z-30 size-full overflow-y-auto md:overflow-hidden bg-transparent pointer-events-none flex flex-col justify-start">
        <div className="mt-20 sm:mt-24 px-5 sm:px-10 max-w-sm sm:max-w-xl pointer-events-auto pb-10">
          <h2 className="special-font hero-heading text-5xl sm:text-8xl bg-linear-to-r from-green-500 via-red-500 to-indigo-600 bg-clip-text text-transparent">
            K<b>a</b>u<b>l</b>
          </h2>

          <p className="mt-2 mb-4 font-robert-regular text-md sm:text-lg text-white leading-relaxed whitespace-pre-line select-text">
            {`त्रिपुरास्या महादेवी भुक्ति-मुक्ति-फल-प्रदा।
न गुरोः सदृशं वस्तु न देवः शङ्करोपमः॥
न च कौलात् परो योगी न विद्या त्रैपुरी समा।
न च शान्तेः परं ज्ञानं न च क्षान्तेः परं सुखम्॥`}
          </p>

          <p className="mb-6 font-robert-regular text-md sm:text-lg text-white/95 leading-relaxed antialiased select-text">
            I can help ultra-high-net-worth individuals, executives, and global
            leaders dismantle subconscious limitations, master absolute mental
            focus and build sustainable material empires through timeless
            metaphysical laws.
          </p>

          <Button
            id="kaulbhaskar-guruji"
            title="Explore our research archive at Tantrasadhana.org"
            leftIcon={<TiLocationArrow />}
            containerClass="!bg-yellow-300 hover:!bg-white text-black font-semibold text-md sm:text-lg transition-all duration-300 w-full sm:w-fit py-3 px-5 rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95"
            onClick={() => window.open("https://tantrasadhana.org", "_blank")}
          />
        </div>
      </div>

      <h1 className="special-font hero-heading absolute bottom-5 right-10 bg-linear-to-r from-green-400 via-red-500 to-indigo-500 bg-clip-text text-transparent z-20 pointer-events-none">
        BH<b>as</b>k<b>a</b>r
      </h1>
    </div>
  );
};

export default Hero;
