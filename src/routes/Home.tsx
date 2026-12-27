// src/routes/Home.tsx
import React, { lazy, Suspense, useState, useEffect } from "react";
import SEO from "../components/SEO";
import { Helmet } from "react-helmet-async";

// 1. Keep Hero static so above-the-fold renders immediately
import Hero from "../components/Hero";

// 2. Layer 1: Immediately below Hero (mounted right after Hero's first paint)
const Cohort = lazy(() => import("../components/Cohort"));
const Intro = lazy(() => import("../components/Intro"));
const Feature = lazy(() => import("../components/Feature"));

// 3. Layer 2 & 3: Below-the-fold sections (loaded on scroll/interaction or 8s idle)
const Camp = lazy(() => import("../components/Camp"));
const DynamicCalendar = lazy(() => import("../components/CalendarComponent"));
const Gallery = lazy(() => import("../components/Gallery"));
const Mudra = lazy(() => import("../components/Mudra"));
const FAQ = lazy(() => import("../components/FAQ"));
const StatsComponent = lazy(() => import("../components/StatsComponent"));
const Story = lazy(() => import("../components/Story"));
const Testimonial = lazy(() => import("../components/Testimonial"));
const Mentor = lazy(() => import("../components/Team"));
const LatestPost = lazy(() => import("../components/LatestPost"));
const Meet = lazy(() => import("../components/Meet"));

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://kaulbhaskar.com",
      url: "https://www.kaulbhaskar.com",
      name: "KAULBHASKAR",
      description:
        "Metaphysical advisory for global leaders via authentic Tantric rituals & Sri Vidya Upasana.",
      publisher: {
        "@id": "https://kaulbhaskar.com",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://kaulbhaskar.com",
      name: "KAULBHASKAR Metaphysical Advisory",
      url: "https://www.kaulbhaskar.com",
      logo: "https://www.kaulbhaskar.com/img/Logo.webp",
      sameAs: ["https://www.tantrasadhana.org"],
    },
  ],
};

const Home: React.FC = () => {
  const [mountLayer1, setMountLayer1] = useState(false);
  const [loadBelowFold, setLoadBelowFold] = useState(false);

  // Yield a frame after Hero paints so main-thread work stays split into small tasks
  useEffect(() => {
    const timer = setTimeout(() => setMountLayer1(true), 120);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const triggerLoad = () => {
      setMountLayer1(true);
      setLoadBelowFold(true);
    };

    window.addEventListener("scroll", triggerLoad, { once: true, passive: true });
    window.addEventListener("pointerdown", triggerLoad, { once: true, passive: true });
    window.addEventListener("touchstart", triggerLoad, { once: true, passive: true });
    window.addEventListener("keydown", triggerLoad, { once: true, passive: true });

    const idleTimer = setTimeout(triggerLoad, 8000);

    return () => {
      window.removeEventListener("scroll", triggerLoad);
      window.removeEventListener("pointerdown", triggerLoad);
      window.removeEventListener("touchstart", triggerLoad);
      window.removeEventListener("keydown", triggerLoad);
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div>
      <SEO
        title="KAULBHASKAR a Legend KAULA | Metaphysical Advisory & Tantra Strategy for Leaders"
        description="Metaphysical advisory for global leaders via authentic Tantric rituals & Sri Vidya Upasana; guided by Sri Kaulbhaskar Ji of the Sri Matsyendra Nath lineage."
        keywords="Kulachara, KAULA MARGA, KAULBHASKAR Guru Ji, Sri MATSYENDRA NATH lineage, Kaula tantra sadhana"
        canonical="https://www.kaulbhaskar.com"
        faq={[
          {
            question: "Who is KAUL BHASKAR ?",
            answer: "Metaphysical Advisor to Elite Leaders",
          },
          {
            question: "What are the primary services offered ?",
            answer:
              "We provides high-performers with data-driven spiritual systems to safely navigate modern power structures",
          },
          {
            question: "What is the charges, if any ?",
            answer:
              "Services range from Astrology Consultation (₹5,000) to specialized rituals like Shat Chandi (₹2,50,000). Contact us for specific details.",
          },
        ]}
        mentors={[
          {
            name: "KAULBHASKAR Guru Ji",
            role: "Spiritual Mentor & Expert in Tantra",
            description:
              "Belongs to the lineage of famous siddha yogi Sri MATSYENDRA NATH Ji.",
            image: "https://www.kaulbhaskar.com/img/Logo.webp",
          },
        ]}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(homeSchema)}
        </script>
      </Helmet>

      {/* Hero renders immediately */}
      <Hero />

      {/* Layer 1: Deferred 120ms so Hero paints first without a long blocking task */}
      {mountLayer1 ? (
        <Suspense fallback={<div className="min-h-[30vh] w-full" />}>
          <Cohort />
          <Intro />
          <Feature />
        </Suspense>
      ) : (
        <div className="min-h-[30vh] w-full" />
      )}

      {/* Layer 2 & 3: Loaded on user interaction/scroll or after 8s idle */}
      {loadBelowFold ? (
        <>
          <Suspense
            fallback={
              <div className="min-h-[500px] w-full bg-zinc-950 rounded-xl" />
            }
          >
            <Camp />
            <DynamicCalendar />
            <Gallery />
            <Mudra />
          </Suspense>

          <Suspense fallback={<div className="min-h-[30vh] w-full" />}>
            <FAQ />
            <StatsComponent />
            <Story />
            <Testimonial />
            <Mentor />
            <LatestPost />
            <Meet />
          </Suspense>
        </>
      ) : (
        <div className="flex-center gap-3 h-[500px] w-full bg-zinc-900 text-zinc-200 rounded-xl border border-zinc-800">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-400 animate-ping" />
          <span>Loading Event Dashboard Workspace...</span>
        </div>
      )}
    </div>
  );
};

export default Home;
