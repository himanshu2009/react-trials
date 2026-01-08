import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import meetUs from "../assets/images/meetUs.png";
import designWork from "../assets/images/designWork.png";
import finalize from "../assets/images/finalize.png";
import track from "../assets/images/track1.png";
import handover from "../assets/images/handover.png";
import loopVideo from "../assets/video/loopVideo.mp4";
 import star from "../assets/images/star.png";

gsap.registerPlugin(ScrollTrigger);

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

function VideoScrollSection() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const titleRef = useRef(null);
  const stageImageRef = useRef(null);
  const stageTitleRef = useRef(null);
  const stageDescRef = useRef(null);
  const stageNumberRef = useRef(null);
  const starsRef = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    const stageImage = stageImageRef.current;
    const stageTitle = stageTitleRef.current;
    const stageDesc = stageDescRef.current;
    const stageNumber = stageNumberRef.current;

    if (!container) return;

    // Create timeline for the entire section
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: `+=${stages.length * 100}vh`, // Total scroll distance
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          // Calculate current stage based on progress
          const progress = self.progress;
          const stageIndex = Math.min(
            Math.floor(progress * stages.length),
            stages.length - 1
          );
          const currentStage = stages[stageIndex];

          // Update content
          if (stageImage) stageImage.src = currentStage.image;
          if (stageTitle) stageTitle.textContent = currentStage.title;
          if (stageDesc) stageDesc.textContent = currentStage.description;
          if (stageNumber) stageNumber.textContent = currentStage.number;
        },
        onComplete: () => {
          // Unpin and allow normal scrolling after all stages
          ScrollTrigger.refresh();
        }
      }
    });

    // Animate stage transitions
    stages.forEach((stage, index) => {
      const stageProgress = index / (stages.length - 1);
      const nextStageProgress = (index + 1) / (stages.length - 1);

      // Fade and scale animations for each stage transition
      if (index > 0) {
        tl.to(stageImage, {
          scale: 0.9,
          opacity: 0.7,
          duration: 0.3,
          ease: "power2.inOut"
        }, stageProgress)
        .to(stageImage, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: "power2.inOut"
        }, stageProgress + 0.3);
      }

      // Animate title and description
      tl.fromTo(stageTitle, 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        stageProgress + 0.2
      )
      .fromTo(stageDesc,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        stageProgress + 0.3
      )
      .fromTo(stageNumber,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
        stageProgress + 0.1
      );
    });

    // Animate stars
    starsRef.current.forEach((star, index) => {
      if (star) {
        gsap.set(star, { rotation: 0 });
        gsap.to(star, {
          rotation: 360,
          duration: 20 + index * 5,
          repeat: -1,
          ease: "none"
        });
      }
    });

    // Video background animation
    gsap.fromTo(video, 
      { scale: 1.1 },
      {
        scale: 1,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "top top",
          scrub: 1
        }
      }
    );

    // Title entrance animation
    gsap.fromTo(titleRef.current,
      { y: -50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          end: "top 50%",
          scrub: 1
        }
      }
    );

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <div 
        ref={containerRef}
        className="relative h-screen w-full text-white flex items-center justify-center bg-black overflow-hidden"
      >
        {/* Background Video */}
        <video
          ref={videoRef}
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={loopVideo} type="video/mp4" />
        </video>

        {/* Main Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center">
          {/* Title */}
          <h2
            ref={titleRef}
            className="text-[32px] md:text-[40px] lg:text-[48px] 2xl:text-[64px] font-giloryB mb-16 text-center"
          >
            How it Works?
          </h2>

          {/* Stage Layout */}
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Stage Card */}
            <div className="relative lg:absolute lg:right-20 2xl:right-64 bg-transparent backdrop-blur-md rounded-2xl border border-white/40 w-[300px] h-[240px] md:w-[714px] md:h-[487px] lg:w-[40vw] lg:h-[60vh] flex items-center justify-center overflow-hidden">
              <img
                ref={stageImageRef}
                src={stages[0].image}
                alt={stages[0].title}
                className="w-full h-full object-contain transition-all duration-500"
              />
              
              {/* Decorative Stars */}
              <img
                ref={el => starsRef.current[0] = el}
                src={star}
                alt="Decoration"
                className="absolute right-0 -bottom-5 md:-bottom-8 w-10 md:w-16"
              />
              <img
                ref={el => starsRef.current[1] = el}
                src={star}
                alt="Decoration"
                className="absolute -right-2 md:-right-4 bottom-2 w-5 md:w-8"
              />
            </div>

            {/* Stage Content */}
            <div className="lg:absolute lg:left-20 2xl:left-64 lg:top-52 2xl:top-64 text-center lg:text-left">
              <h3 
                ref={stageTitleRef}
                className="text-[24px] md:text-[32px] lg:text-[40px] font-giloryS text-[#ffb969] mb-4"
              >
                {stages[0].title}
              </h3>
              <p 
                ref={stageDescRef}
                className="text-[16px] md:text-[18px] lg:text-[24px] font-giloryM w-[400px] lg:w-[500px] mx-auto lg:mx-0"
              >
                {stages[0].description}
              </p>
            </div>

            {/* Stage Number */}
            <div 
              ref={stageNumberRef}
              className="absolute left-[6%] lg:left-2 2xl:left-64 -bottom-24 2xl:bottom-20 text-[200px] text-stroke font-larken z-0"
            >
              {stages[0].number}
            </div>
          </div>
        </div>
      </div>

      {/* Spacer for next section */}
      <div className="h-20 bg-transparent"></div>
    </>
  );
}

export default VideoScrollSection;