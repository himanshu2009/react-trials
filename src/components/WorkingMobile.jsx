import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import meetUs from "../assets/images/meetUs.png";
import designWork from "../assets/images/designWork.png";
import finalize from "../assets/images/finalize.png";
import track from "../assets/images/track1.png";
import handover from "../assets/images/handover.png";
import loopVideo from "../assets/video/loopVideo.mp4";
import star from "../assets/images/star.png";

gsap.registerPlugin(ScrollTrigger);

// Stage data
const stages = [
  {
    title: "Meet us",
    description:
      "Begin your home construction journey by scheduling a meeting through our website or app, giving us a call, or reaching out on WhatsApp.",
    image: meetUs,
    number: 1,
  },
  {
    title: "Design",
    description:
      "After the meeting, our architects will create a home design tailored to your requirements. We ensure that every detail matches your preferences for a perfect outcome.",
    image: designWork,
    number: 2,
  },
  {
    title: "Finalize",
    description:
      "With your confirmation, we'll work on a budget to bring your vision to life. We'll ensure everything is prepared for the next step smoothly.",
    image: finalize,
    number: 3,
  },
  {
    title: "Track",
    description:
      "As construction begins, our mobile app keeps you updated. Track daily progress from anywhere, ensuring your dream home is coming together just as you envisioned.",
    image: track,
    number: 4,
  },
  {
    title: "Handover",
    description:
      "We guarantee your home will be delivered on time and within budget. It's our pride and joy to hand over the keys to your new home.",
    image: handover,
    number: 5,
  },
];

const WorkingMobile = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(containerRef.current.querySelectorAll(".stage-box"));

      gsap.set(items, { 
        opacity: 0, 
        y: isMobile ? 30 : 50,
        scale: isMobile ? 0.95 : 0.9
      });
      gsap.set(items[0], { 
        opacity: 1, 
        y: 0, 
        scale: 1 
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${isMobile ? stages.length * 80 : stages.length * 100}%`,
          scrub: isMobile ? 0.5 : true,
          pin: true,
          anticipatePin: 1,
          refreshPriority: -1,
          onUpdate: (self) => {
            if (videoRef.current && !isMobile) {
              gsap.set(videoRef.current, {
                y: self.progress * -20
              });
            }
          }
        },
      });

      items.forEach((item, i) => {
        if (i === 0) return;

        const prevItem = items[i - 1];
        
        tl.to(prevItem, {
          opacity: 0,
          y: isMobile ? -30 : -50,
          scale: isMobile ? 0.95 : 0.9,
          duration: 0.3,
          ease: "power2.inOut"
        }, i * 0.8)
        
        .to(item, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: "power2.out"
        }, i * 0.8 + 0.1);
      });

      tl.to(items[items.length - 1], {
        opacity: 0,
        y: isMobile ? -30 : -50,
        scale: isMobile ? 0.95 : 0.9,
        duration: 0.3,
        ease: "power2.inOut"
      }, items.length * 0.8);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      <section
        ref={containerRef}
        className="relative h-screen overflow-hidden"
        style={{
          color: "#fff",
          willChange: "transform",
        }}
      >
        {/* Background video */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{ willChange: "transform" }}
        >
          <source src={loopVideo} type="video/mp4" />
        </video>

        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30 z-5"></div>

        {/* Content overlay with fixed title at top */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Fixed title at the top */}
          <div className="pt-8 sm:pt-12 lg:pt-16 px-4 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white">
              How it Works?
            </h2>
          </div>

          {/* Stage boxes container - takes remaining space */}
          <div className="flex-1 flex items-center justify-center px-4">
            <div className="relative w-full max-w-4xl h-auto">
              {stages.map((stage, index) => (
                <div
                  key={index}
                  className="stage-box absolute inset-0 flex flex-col items-center justify-center text-center gap-4 sm:gap-6 px-4"
                  style={{ 
                    opacity: 0,
                    willChange: "transform, opacity"
                  }}
                >
                  {/* Image container */}
                  <div className="relative border border-white/40 rounded-xl sm:rounded-2xl p-4 sm:p-8 flex items-center justify-center w-full max-w-sm sm:max-w-2xl h-48 sm:h-64 lg:h-80 bg-black/20 backdrop-blur-sm">
                    <img
                      src={stage.image}
                      alt={stage.title}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                    />
                    
                    {/* Decorative stars */}
                    <img
                      src={star}
                      alt=""
                      className="absolute -right-2 -bottom-4 w-8 sm:w-12 lg:w-16 hidden sm:block"
                    />
                    <img
                      src={star}
                      alt=""
                      className="absolute right-0 bottom-0 w-4 sm:w-6 lg:w-8 hidden sm:block"
                    />
                  </div>

                  {/* Content */}
                  <div className="relative flex flex-col items-center text-center max-w-lg">
                    {/* Background stage number - positioned better */}
                    <span 
                      className="absolute pointer-events-none text-white/10 font-bold leading-none select-none z-0"
                      style={{
                    fontSize: 'clamp(10px, 25vw, 400px)',
      bottom: 'clamp(-80px, -15vw, -150px)',
      left: 'clamp(-150px, -25vw, -300px)',
      color: 'transparent',
      WebkitTextStroke: '2px rgba(255, 255, 255, 0.3)',
      textStroke: '2px rgba(255, 255, 255, 0.3)',
      fontFamily: 'Arial, sans-serif', // Use a bold, clean font
      fontWeight: '900',
                      }}
                    >
                      {stage.number}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#ffb969] mb-2 sm:mb-4 relative z-10">
                      {stage.title}
                    </h3>
                    <p className="text-sm sm:text-base lg:text-lg leading-relaxed relative z-10">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next section */}
      <section className="min-h-screen bg-amber-300 p-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta corrupti quam quisquam 
            culpa eveniet ipsum repudiandae nihil, consectetur sit odio sed esse consequatur 
            cupiditate amet illo quidem sint itaque vel!
          </p>
        </div>
      </section>
    </div>
  );
};

export default WorkingMobile;
