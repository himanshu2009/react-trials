import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import loopVideo from "../assets/video/loopVideo.mp4";

gsap.registerPlugin(ScrollTrigger);

export default function VideoScrollPin() {
  const videoRef = useRef(null);
  const cardRef=useRef(null);
  const scrollTriggerInstance = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const card=cardRef.current;
    const cardsArray= Array.from(card.querySelectorAll(".card"))

    // Create and store the ScrollTrigger instance
    scrollTriggerInstance.current = ScrollTrigger.create({
      trigger: video,
      start: "top top",
      end: "+=500%", // how long video stays fixed
      pin: true,
      pinSpacing: false, // don't create extra space
      scrub: true,
    });


    cardsArray.map((card,i)=>{
   gsap.to(card,{
    scale:1,
    opacity:0,
    scrollTrigger:{
        trigger:card,
        start: "top 15%", //animation stat jab card ka top visible screen upar se 15% par kar le
    end: "bottom 15%", //animation end jab card ka bottom visible screen niche se 15% par kar le
    scrub: true, //scrub means animation will start when we scroll and will end when we stop scrolling
    markers: true, //to show 

    }
        
    })
    })
    



    return () => {
      // Kill the ScrollTrigger instance on cleanup
      if (scrollTriggerInstance.current) {
        scrollTriggerInstance.current.kill();
        scrollTriggerInstance.current = null;
      }
    };
  }, []);

  return (
    <div>
      {/* Section Before Video */}
      <section className="h-screen flex items-center justify-center bg-blue-200 text-3xl font-bold ">
        Intro Section
      </section>

      {/* Video Layer */}
      <div ref={videoRef} className="relative min-h-[200vh]">
        <video
          src={loopVideo}
          autoPlay
          muted
          loop
          className="w-full h-full object-cover"
        />
      </div>

      {/* Cards that scroll on top of the pinned video */}
    <div
        ref={cardRef}
        className="relative z-10 -mt-screen  flex flex-col items-center space-y-24 pt-[20vh]"
      >
        <div className="card sticky top-[15vh]  h-64 w-96 flex items-center justify-center text-xl font-bold bg-gray-100 shadow-lg rounded-lg">
          Card 1
        </div>
        <div className="card sticky top-[15vh] h-64 w-96 flex items-center justify-center text-xl font-bold bg-gray-100 shadow-lg rounded-lg">
          Card 2
        </div>
        <div className="card sticky top-[15vh] h-64 w-96 flex items-center justify-center text-xl font-bold bg-gray-100 shadow-lg rounded-lg">
          Card 3
        </div>
               <div className="card sticky top-[15vh] h-64 w-96 flex items-center justify-center text-xl font-bold bg-gray-100 shadow-lg rounded-lg">
          Card 4
        </div>
               <div className="card sticky top-[15vh] h-64 w-96 flex items-center justify-center text-xl font-bold bg-gray-100 shadow-lg rounded-lg">
          Card 5
        </div>
      </div>

      {/* Section After Video */}
      <section className="h-screen flex items-center justify-center bg-green-200 text-3xl font-bold">
        Outro Section
      </section>
    </div>
  );
}


