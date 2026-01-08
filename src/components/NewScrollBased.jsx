


// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
//  import star from "../assets/images/star.png";

// // Your stages array
// const stages = [
//   {
//     title: "Meet us",
//     description:
//       "Begin your home construction journey by scheduling a meeting through our website or app, giving us a call, or reaching out on WhatsApp.",
//     number: 1,
//   },
//   {
//     title: "Design",
//     description:
//       "After the meeting, our architects will create a home design tailored to your requirements. We ensure that every detail matches your preferences for a perfect outcome.",
//     number: 2,
//   },
//   {
//     title: "Finalize",
//     description:
//       "With your confirmation, we'll work on a budget to bring your vision to life. We'll ensure everything is prepared for the next step smoothly.",
//     number: 3,
//   },
//   {
//     title: "Track",
//     description:
//       "As construction begins, our mobile app keeps you updated. Track daily progress from anywhere, ensuring your dream home is coming together just as you envisioned.",
//     number: 4,
//   },
//   {
//     title: "Handover",
//     description:
//       "We guarantee your home will be delivered on time and within budget. It's our pride and joy to hand over the keys to your new home.",
//     number: 5,
//   },
// ];

// gsap.registerPlugin(ScrollTrigger);

// const NewScrollBased = () => {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const items = gsap.utils.toArray(".stage-box");

//       gsap.set(items, { autoAlpha: 0, y: 50 }); // hide initially

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: "top top",
//           end: `+=${stages.length * 100}%`, // longer scroll for more stages
//           scrub: true,
//           pin: true,
//         },
//       });

//       items.forEach((item, i) => {
//         tl.to(item, { autoAlpha: 1, y: 0, duration: 0.5 })
//           .to(item, { autoAlpha: 0, y: -50, duration: 0.5 }, "+=0.5");
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={containerRef}
//       style={{
//         height: "100vh",
//         background: "#111",
//         color: "#fff",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         fontSize: "1.5rem",
//       }}
//     >
//       <div style={{ position: "relative", width: "60%", height: "60%" }}>
//         {stages.map((stage, index) => (
//            <div key={index} className=" w-full  stage-box    bg-white/10 backdrop-blur-md rounded-2xl  px-8 flex flex-col items-center text-center gap-4 ">   
//           <div
//             className="relative lg:absolute lg:right-20 2xl:right-64 bg-transparent backdrop-blur-md rounded-2xl border border-white/40 w-[300px] h-[240px] md:w-[714px] md:h-[487px] lg:w-[40vw] lg:h-[60vh] items-center justify-center mx-auto"
//           >
         
//             <img
//               src={stage.image}
//               alt={stage.title}
//               className="w-full h-full object-contain"
//             />



//             <img src={star} alt="Home construction Bengaluru" className="absolute right-0 -bottom-5 md:-bottom-8 w-10 md:w-16"/><img src={star} alt="Home construction Bengaluru" className="absolute -right-2 md:-right-4 bottom-2 w-5 md:w-8"/>
            
//              </div>
//               <div className="flex ">
//                <span className="text-[400px] font-larken text-white/10">
//               {stage.number}
//             </span>
//           <div className="flex flex-col gap-8 ">
//             <h3 className="text-3xl font-bold text-[32px] md:text-[40px] lg:text-[48px] text-[#ffb969]">{stage.title}</h3>
              
//             <p className="text-[16px]  md:text-[18px] lg:text-[24px] max-w-xl">{stage.description}</p>
//             </div>
//             </div>
           
//             </div>
//         ))}
//       </div>
//     </section>
//   );
// }



// export default NewScrollBased


// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import star from "../assets/images/star.png";
// import loopVideo from "../assets/video/loopVideo.mp4";
// const stages = [
//   {
//     title: "Meet us",
//     description:
//       "Begin your home construction journey by scheduling a meeting through our website or app, giving us a call, or reaching out on WhatsApp.",
//     number: 1,
//   },
//   {
//     title: "Design",
//     description:
//       "After the meeting, our architects will create a home design tailored to your requirements. We ensure that every detail matches your preferences for a perfect outcome.",
//     number: 2,
//   },
//   {
//     title: "Finalize",
//     description:
//       "With your confirmation, we'll work on a budget to bring your vision to life. We'll ensure everything is prepared for the next step smoothly.",
//     number: 3,
//   },
//   {
//     title: "Track",
//     description:
//       "As construction begins, our mobile app keeps you updated. Track daily progress from anywhere, ensuring your dream home is coming together just as you envisioned.",
//     number: 4,
//   },
//   {
//     title: "Handover",
//     description:
//       "We guarantee your home will be delivered on time and within budget. It's our pride and joy to hand over the keys to your new home.",
//     number: 5,
//   },
// ];

// gsap.registerPlugin(ScrollTrigger);

// const NewScrollBased = () => {
//   const containerRef = useRef(null);
//     const scrollTriggerInstance = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const items = gsap.utils.toArray(".stage-box");
//     //       const video = videoRef.current;

//     //   scrollTriggerInstance.current = ScrollTrigger.create({
//     //   trigger: video,
//     //   start: "top top",
//     //   end: "+=500%", // how long video stays fixed
//     //   pin: true,
//     //   pinSpacing: false, // don't create extra space
//     //   scrub: true,
//     // });


//      gsap.set(items, { autoAlpha: 0, y: 50 });

// // Make the first card visible immediately
// gsap.set(items[0], { autoAlpha: 1, y: 0 });

// const tl = gsap.timeline({
//   scrollTrigger: {
//     trigger: containerRef.current,
//     start: "top top",
//     end: `+=${stages.length * 100}%`,
//     scrub: true,
//     pin: true,
//   },
// });

// items.forEach((item, i) => {
//   tl.to(item, { autoAlpha: 1, y: 0, duration: 0.5 })
//     .to(item, { autoAlpha: 0, y: -50, duration: 0.5 }, "+=0.5");
// });

//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={containerRef}
//       style={{
//         height: "100vh",
//         background: "#111",
//         color: "#fff",
//         position:"relative",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
        
//       }}
//     >
       
//          <video
//   className=" absolute left-0 top-0 w-full h-full object-cover z-0"
//   autoPlay
//   muted
//   loop
//   playsInline
// >
//   <source src={loopVideo} type="video/mp4" />
// </video>
//    <div className="z-10">
//    <h2 className="text-4xl lg:text-6xl font-bold mb-20 text-center text-white">
//           How it Works?
//         </h2>
//       {/* Make this relative so children can be absolutely positioned */}
//       <div style={{ position: "relative", width: "80%", height: "80%",zIndex:"10" }}>
//         {stages.map((stage, index) => (
//           <div
//             key={index}
//             className="stage-box bg-white/10 backdrop-blur-md rounded-2xl px-8 flex flex-col items-center text-center gap-4"
//             style={{
//               position: "absolute", // so all boxes stack
//               top: 0,
//               left: 0,
//               width: "100%",
//               height: "100%",
//               opacity: 0,
//             }}
//           >
//             {/* Image container */}
//             <div className="relative border border-white/40 w-[300px] h-[240px] md:w-[714px] md:h-[487px] lg:w-[40vw] lg:h-[60vh] mx-auto flex items-center justify-center">
//               {stage.image && (
//                 <img
//                   src={stage.image}
//                   alt={stage.title}
//                   className="w-full h-full object-contain"
//                 />
//               )}
//               <img
//                 src={star}
//                 alt="Home construction Bengaluru"
//                 className="absolute right-0 -bottom-5 md:-bottom-8 w-10 md:w-16"
//               />
//               <img
//                 src={star}
//                 alt="Home construction Bengaluru"
//                 className="absolute -right-2 md:-right-4 bottom-2 w-5 md:w-8"
//               />
//             </div>

//             {/* Text + Number */}
//             <div className="flex items-center gap-6">
//               <span className="text-[100px] md:text-[200px] font-larken text-white/10">
//                 {stage.number}
//               </span>
//               <div className="flex flex-col gap-4 text-left">
//                 <h3 className="text-3xl font-bold text-[#ffb969]">
//                   {stage.title}
//                 </h3>
//                 <p className="text-[16px] md:text-[18px] lg:text-[20px] max-w-xl">
//                   {stage.description}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//       </div>
//     </section>
//   );
// };

// export default NewScrollBased;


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

const NewScrollBased = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
     const items = gsap.utils.toArray(containerRef.current.querySelectorAll(".stage-box"));


      // Start with all hidden
      gsap.set(items, { autoAlpha: 0, y: 50 });
      gsap.set(items[0], { autoAlpha: 1, y: 0 }); // First box visible

      // Create one long timeline for all stages
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${stages.length * 100}%`, // Longer scroll for more stages
          scrub: true,
          pin: true, // Keeps section fixed while animating
        },
      });

      // For each stage, fade it in, wait, fade it out
      items.forEach((item, i) => {
        tl.to(item, { autoAlpha: 1, y: 0,  })
          .to(item, { autoAlpha: 0, y: -50,  }, "+=0.5");
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
    <section
      ref={containerRef}
      style={{
        height: "100vh",
        position: "relative",
        color: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Background video - stays fixed because section is pinned */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={loopVideo} type="video/mp4" />
      </video>

      {/* Content overlay */}
      <div className="z-10 relative flex flex-col items-center justify-center h-full">
        <h2 className="text-4xl lg:text-6xl font-bold mb-16 text-center">
          How it Works?
        </h2>

        {/* Box container - all boxes stack at same position */}
        <div style={{ position: "relative", width: "80%", height: "70%" }}>
          {stages.map((stage, index) => (
        <div
  key={index}
  className="stage-box absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center text-center gap-8 px-4"
  style={{ opacity: 0 }}
>
  {/* Framed Illustration */}
  <div className="relative border border-white/40 rounded-2xl p-8 flex items-center justify-center w-[300px] h-[240px] md:w-[714px] md:h-[487px] lg:w-[40vw] lg:h-[50vh] bg-black/20 backdrop-blur-md">
    <img
      src={stage.image}
      alt={stage.title}
      className="max-w-full max-h-full object-contain"
    />
    {/* Decorative stars */}
    <img
      src={star}
      alt="Star"
      className="absolute right-0 -bottom-5 md:-bottom-8 w-10 md:w-16"
    />
    <img
      src={star}
      alt="Star"
      className="absolute -right-2 md:-right-4 bottom-2 w-5 md:w-8"
    />


  </div>

  {/* Title */}
<div className="relative flex flex-col items-center text-center">
  {/* Big faint stage number */}
  <span className="absolute bottom-[-150px] left-[-300px] text-[300px] md:text-[500px] font-larken text-white/10 pointer-events-none leading-none">
    {stage.number}
  </span>

  <h3 className="text-3xl font-bold text-[#ffb969]">{stage.title}</h3>
  <p className="text-[16px] md:text-[18px] lg:text-[20px] max-w-xl">
    {stage.description}
  </p>
</div>

</div>

          ))}
        </div>
      </div>
    </section>
    <section className="min-h-screen bg-amber-300" >
      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta corrupti quam quisquam culpa eveniet ipsum repudiandae nihil, consectetur sit odio sed esse consequatur cupiditate amet illo quidem sint itaque vel! Laboriosam tempora, quae aperiam deleniti labore cum neque omnis aliquid nam eos velit sint accusantium corrupti. Explicabo obcaecati aut dolores cum nam, et reiciendis nesciunt aperiam beatae quidem pariatur quasi voluptatibus odio fugit omnis unde! Possimus beatae magnam odio corrupti dicta eveniet voluptate saepe ipsum sed corporis tenetur labore assumenda earum voluptates ut doloremque, sit, quo tempora voluptas necessitatibus temporibus facilis maxime! Ullam, sint facere. Impedit rerum non quis ducimus iusto reprehenderit cum ratione? Animi a, cupiditate tempora blanditiis natus maxime laudantium voluptatibus doloribus ipsa asperiores, voluptate earum exercitationem dolores. Minus tempora iusto quae porro totam tenetur voluptatibus, facilis excepturi aperiam? Quos eaque, ipsa dolor nihil minima assumenda repellendus reprehenderit quod! Quas sequi accusantium hic dolorum quia harum ipsam, numquam voluptate veniam officia repellat adipisci esse recusandae eum pariatur nisi officiis atque facilis itaque in sapiente modi est incidunt. Et nam, soluta mollitia vero sunt neque esse sit excepturi nulla suscipit velit numquam repellat, cum officia voluptate consequatur eius dolorem porro magnam? Non incidunt illum quasi deserunt, consequatur excepturi esse?
    </section>
    </div>
  );
};

export default NewScrollBased;




// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import star from "../assets/images/star.png";

// const stages = [
//   { title: "Meet us", description: "Begin your home construction journey...", number: 1 },
//   { title: "Design", description: "Our architects will create a home design...", number: 2 },
//   { title: "Finalize", description: "With your confirmation, we'll work on a budget...", number: 3 },
//   { title: "Track", description: "As construction begins, our mobile app keeps you updated...", number: 4 },
//   { title: "Handover", description: "We guarantee your home will be delivered...", number: 5 },
// ];

// gsap.registerPlugin(ScrollTrigger);

// const NewScrollBased = () => {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const items = gsap.utils.toArray(".stage-box");

//       gsap.set(items, { autoAlpha: 0, y: 50 });

//       items.forEach((item, i) => {
//         ScrollTrigger.create({
//           trigger: containerRef.current,
//           start: () => `top+=${i * window.innerHeight} top`,
//           end: () => `+=${window.innerHeight}`,
//           pin: true,
//           snap: 1, // snaps to each stage
//           onEnter: () => gsap.to(item, { autoAlpha: 1, y: 0, duration: 0.5 }),
//           onLeave: () => gsap.to(item, { autoAlpha: 0, y: -50, duration: 0.5 }),
//           onEnterBack: () => gsap.to(item, { autoAlpha: 1, y: 0, duration: 0.5 }),
//           onLeaveBack: () => gsap.to(item, { autoAlpha: 0, y: 50, duration: 0.5 }),
//         });
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={containerRef} style={{ height: `${stages.length * 100}vh`, background: "#111", color: "#fff" }}>
//       <div style={{ position: "relative", width: "80%", height: "100vh", margin: "0 auto" }}>
//         {stages.map((stage, index) => (
//           <div
//             key={index}
//             className="stage-box absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center bg-white/10 backdrop-blur-md rounded-2xl px-8 text-center"
//           >
//             <div className="relative border border-white/40 w-[300px] h-[240px] md:w-[714px] md:h-[487px] lg:w-[40vw] lg:h-[60vh] mx-auto flex items-center justify-center">
//               <img
//                 src={star}
//                 alt="Star decoration"
//                 className="absolute right-0 -bottom-5 md:-bottom-8 w-10 md:w-16"
//               />
//               <img
//                 src={star}
//                 alt="Star decoration"
//                 className="absolute -right-2 md:-right-4 bottom-2 w-5 md:w-8"
//               />
//             </div>
//             <div className="flex items-center gap-6 mt-6">
//               <span className="text-[100px] md:text-[200px] font-larken text-white/10">
//                 {stage.number}
//               </span>
//               <div className="flex flex-col gap-4 text-left">
//                 <h3 className="text-3xl font-bold text-[#ffb969]">{stage.title}</h3>
//                 <p className="text-[16px] md:text-[18px] lg:text-[20px] max-w-xl">
//                   {stage.description}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default NewScrollBased;



// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import star from "../assets/images/star.png";
// import loopVideo from "../assets/video/loopVideo.mp4";

// gsap.registerPlugin(ScrollTrigger);

// // Stage data
// const stages = [
//   {
//     title: "Meet us",
//     description:
//       "Begin your home construction journey by scheduling a meeting through our website or app, giving us a call, or reaching out on WhatsApp.",
//     number: 1,
//   },
//   {
//     title: "Design",
//     description:
//       "After the meeting, our architects will create a home design tailored to your requirements. We ensure that every detail matches your preferences for a perfect outcome.",
//     number: 2,
//   },
//   {
//     title: "Finalize",
//     description:
//       "With your confirmation, we'll work on a budget to bring your vision to life. We'll ensure everything is prepared for the next step smoothly.",
//     number: 3,
//   },
//   {
//     title: "Track",
//     description:
//       "As construction begins, our mobile app keeps you updated. Track daily progress from anywhere, ensuring your dream home is coming together just as you envisioned.",
//     number: 4,
//   },
//   {
//     title: "Handover",
//     description:
//       "We guarantee your home will be delivered on time and within budget. It's our pride and joy to hand over the keys to your new home.",
//     number: 5,
//   },
// ];

// const NewScrollBased = () => {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const items = gsap.utils.toArray(".stage-box");

//       // Start with all hidden
//       gsap.set(items, { autoAlpha: 0, y: 50 });
//       gsap.set(items[0], { autoAlpha: 1, y: 0 }); // First box visible

//       // Create one long timeline for all stages
//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: "top top",
//           end: `+=${stages.length * 100}%`, // Longer scroll for more stages
//           scrub: true,
//           pin: true, // Keeps section fixed while animating
//         },
//       });

//       // For each stage, fade it in, wait, fade it out
//       items.forEach((item, i) => {
//         tl.to(item, { autoAlpha: 1, y: 0, duration: 0.5 })
//           .to(item, { autoAlpha: 0, y: -50, duration: 0.5 }, "+=0.5");
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={containerRef}
//       style={{
//         height: "100vh",
//         position: "relative",
//         color: "#fff",
//         overflow: "hidden",
//       }}
//     >
//       {/* Background video - stays fixed because section is pinned */}
//       <video
//         className="absolute top-0 left-0 w-full h-full object-cover z-0"
//         autoPlay
//         muted
//         loop
//         playsInline
//       >
//         <source src={loopVideo} type="video/mp4" />
//       </video>

//       {/* Content overlay */}
//       <div className="z-10 relative flex flex-col items-center justify-center h-full">
//         <h2 className="text-4xl lg:text-6xl font-bold mb-16 text-center">
//           How it Works?
//         </h2>

//         {/* Box container - all boxes stack at same position */}
//         <div style={{ position: "relative", width: "80%", height: "70%" }}>
//           {stages.map((stage, index) => (
//             <div
//               key={index}
//               className="stage-box absolute top-0 left-0 w-full h-full bg-white/10 backdrop-blur-md rounded-2xl px-8 flex flex-col items-center justify-center gap-6 text-center"
//               style={{ opacity: 0 }} // Hidden initially
//             >
//               {/* Stage number + details */}
//               <div className="flex items-center gap-6">
//                 <span className="text-[100px] md:text-[200px] font-larken text-white/10">
//                   {stage.number}
//                 </span>
//                 <div className="flex flex-col gap-4 text-left">
//                   <h3 className="text-3xl font-bold text-[#ffb969]">
//                     {stage.title}
//                   </h3>
//                   <p className="text-[16px] md:text-[18px] lg:text-[20px] max-w-xl">
//                     {stage.description}
//                   </p>
//                 </div>
//               </div>

//               {/* Decorative stars */}
//               <div className="relative border border-white/40 w-[300px] h-[240px] md:w-[714px] md:h-[487px] lg:w-[40vw] lg:h-[50vh] mx-auto flex items-center justify-center">
//                 <img
//                   src={star}
//                   alt="Star"
//                   className="absolute right-0 -bottom-5 md:-bottom-8 w-10 md:w-16"
//                 />
//                 <img
//                   src={star}
//                   alt="Star"
//                   className="absolute -right-2 md:-right-4 bottom-2 w-5 md:w-8"
//                 />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default NewScrollBased;



// import React, { useEffect, useRef } from "react";

// // Mock GSAP and ScrollTrigger for demo purposes
// const gsap = {
//   registerPlugin: () => {},
//   context: (callback, ref) => {
//     const ctx = { revert: () => {} };
//     if (ref && ref.current) {
//       callback();
//     }
//     return ctx;
//   },
//   utils: {
//     toArray: (selector) => {
//       if (typeof selector === 'string') {
//         return Array.from(document.querySelectorAll(selector));
//       }
//       return [];
//     }
//   },
//   set: () => {},
//   timeline: () => ({
//     to: () => ({ to: () => {} })
//   })
// };

// const ScrollTrigger = {
//   create: () => {}
// };

// gsap.registerPlugin(ScrollTrigger);

// // Mock assets
// const star = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ffb969'%3E%3Cpath d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/%3E%3C/svg%3E";
// const loopVideo = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

// // Stage data
// const stages = [
//   {
//     title: "Meet us",
//     description:
//       "Begin your home construction journey by scheduling a meeting through our website or app, giving us a call, or reaching out on WhatsApp.",
//     number: 1,
//   },
//   {
//     title: "Design",
//     description:
//       "After the meeting, our architects will create a home design tailored to your requirements. We ensure that every detail matches your preferences for a perfect outcome.",
//     number: 2,
//   },
//   {
//     title: "Finalize",
//     description:
//       "With your confirmation, we'll work on a budget to bring your vision to life. We'll ensure everything is prepared for the next step smoothly.",
//     number: 3,
//   },
//   {
//     title: "Track",
//     description:
//       "As construction begins, our mobile app keeps you updated. Track daily progress from anywhere, ensuring your dream home is coming together just as you envisioned.",
//     number: 4,
//   },
//   {
//     title: "Handover",
//     description:
//       "We guarantee your home will be delivered on time and within budget. It's our pride and joy to hand over the keys to your new home.",
//     number: 5,
//   },
// ];

// const NewScrollBased = () => {
//   const containerRef = useRef(null);
//   const isInitialized = useRef(false);

//   useEffect(() => {
//     // Ensure the component is mounted and refs are available
//     if (!containerRef.current || isInitialized.current) return;
    
//     // Add a small delay to ensure DOM is fully rendered
//     const timeoutId = setTimeout(() => {
//       if (!containerRef.current) return;
      
//       const ctx = gsap.context(() => {
//         try {
//           // Make sure we're selecting elements that exist
//           const items = gsap.utils.toArray(".stage-box");
          
//           // Only proceed if we found elements
//           if (items.length === 0) {
//             console.warn("No stage-box elements found");
//             return;
//           }

//           // Verify each item is a valid DOM element
//           const validItems = items.filter(item => 
//             item && 
//             item.nodeType === Node.ELEMENT_NODE && 
//             typeof item.getBoundingClientRect === 'function'
//           );

//           if (validItems.length === 0) {
//             console.warn("No valid DOM elements found");
//             return;
//           }

//           // Start with all hidden
//           gsap.set(validItems, { autoAlpha: 0, y: 50 });
          
//           // Make first box visible if it exists
//           if (validItems[0]) {
//             gsap.set(validItems[0], { autoAlpha: 1, y: 0 });
//           }

//           // Create timeline only if we have valid items
//           const tl = gsap.timeline({
//             scrollTrigger: {
//               trigger: containerRef.current,
//               start: "top top",
//               end: `+=${stages.length * 100}%`,
//               scrub: true,
//               pin: true,
//               pinSpacing: true,
//               anticipatePin: 1,
//               refreshPriority: -1
//             },
//           });

//           // Animate each valid item
//           validItems.forEach((item, i) => {
//             if (item && typeof item.getBoundingClientRect === 'function') {
//               tl.to(item, { autoAlpha: 1, y: 0, duration: 0.5 })
//                 .to(item, { autoAlpha: 0, y: -50, duration: 0.5 }, "+=0.5");
//             }
//           });

//           isInitialized.current = true;

//         } catch (error) {
//           console.error("GSAP Animation Error:", error);
//         }
//       }, containerRef);

//       return () => {
//         if (ctx && typeof ctx.revert === 'function') {
//           ctx.revert();
//         }
//         isInitialized.current = false;
//       };
//     }, 100);

//     return () => {
//       clearTimeout(timeoutId);
//     };
//   }, []);

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       isInitialized.current = false;
//     };
//   }, []);

//   return (
//     <section
//       ref={containerRef}
//       className="relative h-screen overflow-hidden text-white"
//       style={{
//         position: "relative",
//         color: "#fff",
//         overflow: "hidden",
//       }}
//     >
//       {/* Background video - stays fixed because section is pinned */}
//       <video
//         className="absolute top-0 left-0 w-full h-full object-cover z-0"
//         autoPlay
//         muted
//         loop
//         playsInline
//         onError={(e) => console.log("Video load error:", e)}
//       >
//         <source src={loopVideo} type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       {/* Content overlay */}
//       <div className="z-10 relative flex flex-col items-center justify-center h-full">
//         <h2 className="text-4xl lg:text-6xl font-bold mb-16 text-center">
//           How it Works?
//         </h2>

//         {/* Box container - all boxes stack at same position */}
//         <div className="relative w-4/5 h-3/4">
//           {stages.map((stage, index) => (
//             <div
//               key={`stage-${index}-${stage.number}`}
//               className="stage-box absolute top-0 left-0 w-full h-full bg-white/10 backdrop-blur-md rounded-2xl px-8 flex flex-col items-center justify-center gap-6 text-center"
//               style={{ opacity: 0 }}
//               data-stage={index}
//             >
//               {/* Stage number + details */}
//               <div className="flex items-center gap-6">
//                 <span className="text-6xl md:text-8xl lg:text-9xl font-bold text-white/10">
//                   {stage.number}
//                 </span>
//                 <div className="flex flex-col gap-4 text-left">
//                   <h3 className="text-2xl md:text-3xl font-bold text-amber-400">
//                     {stage.title}
//                   </h3>
//                   <p className="text-sm md:text-base lg:text-lg max-w-xl leading-relaxed">
//                     {stage.description}
//                   </p>
//                 </div>
//               </div>

//               {/* Decorative container with stars */}
//               <div className="relative border border-white/40 rounded-lg w-72 h-48 md:w-96 md:h-64 lg:w-[500px] lg:h-80 mx-auto flex items-center justify-center bg-black/10">
//                 {/* Placeholder content */}
//                 <div className="text-white/50 text-lg">Stage {stage.number}</div>
                
//                 {/* Decorative stars */}
//                 <img
//                   src={star}
//                   alt="Star"
//                   className="absolute right-0 -bottom-4 md:-bottom-6 w-8 md:w-12"
//                   onError={(e) => { e.target.style.display = 'none'; }}
//                 />
//                 <img
//                   src={star}
//                   alt="Star"
//                   className="absolute -right-1 md:-right-2 bottom-1 w-4 md:w-6"
//                   onError={(e) => { e.target.style.display = 'none'; }}
//                 />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default NewScrollBased;