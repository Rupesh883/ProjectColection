"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  const boxRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(boxRef.current, {
      x: 300,
      rotation: 360,
      scale: 1.5,
      duration: 3,
     
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 20%",          // screen center
        end: "bottom bottom-=150",   
        scrub: true, // bottom se pehle
        markers: true,
        pin: true,
        snap: {
			snapTo: 'labels', // snap to the closest label in the timeline
			duration: { min: 0.2, max: 3 }, // the snap animation should be at least 0.2 seconds, but no more than 3 seconds (determined by velocity)
			delay: 0.2, // wait 0.2 seconds from the last scroll event before doing the snapping
			ease: 'power1.inOut' // the ease of the snap animation ("power3" by default)
		}
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <main>
      {/* Spacer */}
      <div style={spacerStyle}>Scroll Down 👇</div>

      <div style={contentStyle}>Extra Content</div>

      {/* Trigger Section */}
      <section ref={sectionRef} style={sectionStyle}>
        <div ref={boxRef} style={boxStyle}></div>
      </section>

      <div style={contentStyle}>More Content</div>

      <div style={spacerStyle}>End</div>
    </main>
  );
}

/* Styles */
const spacerStyle = {
  height: "100vh",
  background: "#eee",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "40px",

  
};

const sectionStyle = {
  height: "100vh",
  background: "#111",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const boxStyle = {
  width: "200px",
  height: "200px",
  background: "orange"
};

const contentStyle = {
  height: "150vh",
  background: "#ccc",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "30px"
};
