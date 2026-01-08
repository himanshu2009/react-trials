import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollBox = () => {
  const boxRef = useRef(null);

  useEffect(() => {
    const el = boxRef.current;

    const animation = gsap.to(el, {
      x: 300,
      duration: 2,
      scrollTrigger: {
        trigger: el,
        start: "top 80%",     // when top of box hits 80% viewport
        end: "top 30%",       // when top hits 30%
        scrub: true,
        markers: true         // show visual markers (for dev)
      }
    });

    // Cleanup on unmount
    return () => {
      if (animation.scrollTrigger) animation.scrollTrigger.kill();
      animation.kill();
    };
  }, []);

  return (
    <div style={{ height: "200vh", padding: "100px" }}>
      <div
        ref={boxRef}
        style={{
          width: "100px",
          height: "100px",
          background: "red"
        }}
      />
    </div>
  );
};

export default ScrollBox;
