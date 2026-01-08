import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// Optional smooth scrolling (install: npm i lenis)
// import Lenis from "lenis";
import loopVideo from "../assets/video/loopVideo.mp4";

gsap.registerPlugin(ScrollTrigger);

/**
 * FixedVideoScrollFiveSteps
 * - Pins a background video while you scroll through 5 steps/cards.
 * - Smooth + snap-to-step scroll using GSAP ScrollTrigger.
 * - Tailwind for styling.
 *
 * Usage:
 *   <FixedVideoScrollFiveSteps videoSrc={yourVideoPath} stepsData={[...optional custom steps...]} />
 */
export default function Habi({
  videoSrc = loopVideo,
  stepsData = [
    { title: "Meet Us", desc: "Kick off with a quick discovery call to align on scope and budget." },
    { title: "Design", desc: "We sketch concepts, refine layouts, and lock materials." },
    { title: "Finalize", desc: "Freeze the BOQ, schedule, and responsibilities." },
    { title: "Track", desc: "Live site updates, costs, and approvals—right in the app." },
    { title: "Handover", desc: "Final checks, walkthrough, and warranty documentation." },
  ],
}) {
  const containerRef = useRef(null); // scope for GSAP context
  const sectionRef = useRef(null);   // the pinned section
  const cardsRef = useRef([]);       // array of card refs
  const videoRef = useRef(null);
  // const lenisRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // ---- OPTIONAL: Lenis smooth scroll ----
      // const lenis = new Lenis({
      //   smoothWheel: true,
      //   wheelMultiplier: 1.0,
      //   duration: 1.2,
      // });
      // lenisRef.current = lenis;
      // function raf(time) {
      //   lenis.raf(time);
      //   ScrollTrigger.update();
      //   requestAnimationFrame(raf);
      // }
      // requestAnimationFrame(raf);

      // Set initial state
      const cards = cardsRef.current.filter(Boolean);
      gsap.set(cards, { autoAlpha: 0, y: 24, scale: 0.98 });
      if (cards[0]) gsap.set(cards[0], { autoAlpha: 1, y: 0, scale: 1 });

      // Timeline that controls which card is visible per step
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          // 5 steps => 5x viewport distance by default (responsive)
          end: () => "+=" + window.innerHeight * stepsData.length,
          pin: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
          // markers: true, // uncomment to debug
          snap: {
            snapTo: "labelsDirectional", // snap to timeline labels
            duration: { min: 0.15, max: 0.35 },
            delay: 0.05,
            ease: "power1.inOut",
          },
        },
      });

      stepsData.forEach((step, i) => {
        const label = `step-${i}`;
        tl.addLabel(label);
        // fade in current card
        tl.to(cards[i], { autoAlpha: 1, y: 0, scale: 1, duration: 0.35 }, label);
        // fade out previous card
        if (i > 0) {
          tl.to(cards[i - 1], { autoAlpha: 0, y: -24, duration: 0.3 }, label);
        }
      });

      // Optional: subtly scale video for parallax feel across the whole sequence
      if (videoRef.current) {
        gsap.fromTo(
          videoRef.current,
          { scale: 1 },
          {
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: () => "+=" + window.innerHeight * stepsData.length,
              scrub: true,
            },
          }
        );
      }

      // Performance tweaks
      gsap.set(".step-card", { willChange: "transform, opacity", force3D: true });
      gsap.set(videoRef.current, { willChange: "transform" });
    }, containerRef);

    return () => {
      ctx.revert();
      // if (lenisRef.current) {
      //   lenisRef.current.destroy();
      //   lenisRef.current = null;
      // }
    };
  }, [stepsData.length]);

  return (
    <div ref={containerRef} className="w-full bg-neutral-950 text-white">
      {/* Intro spacer so the pinned section enters nicely */}
      <div className="h-[60vh] flex items-center justify-center text-center px-6">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">
            Smooth, Snap-to-Step Scrollytelling with a Fixed Video
          </h1>
          <p className="mt-4 text-neutral-300">
            Scroll down to progress through the five stages. The background video stays pinned until all steps complete.
          </p>
        </div>
      </div>

      {/* Pinned section with background video + overlayed cards */}
      <section ref={sectionRef} className="relative h-screen overflow-hidden">
        {/* Background video */}
        <div className="absolute inset-0 -z-10">
          <video
            ref={videoRef}
            className="h-full w-full object-cover [backface-visibility:hidden] [transform:translateZ(0)]"
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            // poster="/assets/video/poster.jpg" // optional poster
          />
          {/* gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        {/* Cards stacked in the center; GSAP controls which is visible */}
        <div className="absolute inset-0 grid place-items-center px-6">
          {stepsData.map((s, i) => (
            <article
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="step-card max-w-xl w-full rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-6 md:p-8 shadow-2xl transform-gpu"
            >
              <div className="text-xs uppercase tracking-widest text-white/70">Step {i + 1} / {stepsData.length}</div>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">{s.title}</h2>
              <p className="mt-3 text-neutral-200 leading-relaxed">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Outro content after video unpins */}
      <div className="min-h-[100vh] flex items-center justify-center px-6">
        <div className="max-w-2xl text-center">
          <h3 className="text-2xl md:text-4xl font-semibold">And we\'re done 🎉</h3>
          <p className="mt-4 text-neutral-300">
            After completing all five steps, the video unpins and the page continues as normal. Put any CTA or next section here.
          </p>
        </div>
      </div>
    </div>
  );
}
