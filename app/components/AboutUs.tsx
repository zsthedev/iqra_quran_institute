"use client";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import Stats from "./Stats";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const path = usePathname();

  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%", // Animation starts when the section is 70% in the viewport
        end: "bottom 30%", // Ends when the section is 30% out of the viewport
        scrub: false,
      },
    });

    tl.from(imageRef.current, {
      x: -100,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    }).from(
      contentRef.current,
      {
        x: 100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.6" // Overlap animations for smoother effect
    );

    return () => {};
  }, []);

  return (
    <div
      id="about-section"
      className={`w-full  flex items-center p-[25px] md:p-[50px]
        ${
          path === "/"
            ? "bg-foreground text-background"
            : "bg-background text-foreground"
        }
        
        ${path === "/about" ? "min-h-screen mt-[72px]" : ""}`}
      ref={sectionRef}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px] w-full h-full items-center">
        {/* Image Section */}
        <div
          className={`w-full h-[300px]  bg-white rounded-lg overflow-hidden ${
            path === "/about" ? "lg:h-screen" : "lg:h-[600px]"
          }`}
          ref={imageRef}
        >
          <Image
            src={"/about_image.jpg"}
            width={1000}
            height={1000}
            alt="About Us Image"
            className="w-full h-screen object-cover object-center"
          />
        </div>

        {/* Content Section */}
        <div
          className={`h-full flex flex-col ${
            path === "/about" ? "justify-center" : "justify-between"
          }  items-start gap-[16px]`}
          ref={contentRef}
        >
          <div className="heading">
            <h2 className={`${path == "/" ? "text-foreground" : "text-foreground"}`}>About Us</h2>
            <p className="text-sm lg:text-base leading-relaxed">
              Welcome to Iqran Quran Institute, a dedicated platform for
              teaching the Holy Quran online to students across the globe. Our
              mission is to make Quranic education accessible to everyone,
              regardless of their location or schedule. With a team of qualified
              and experienced tutors, we provide personalized learning
              experiences tailored to the needs of each student. At Iqran Quran
              Institute, we use interactive and effective teaching methods to
              ensure students of all ages and backgrounds can connect with the
              Quran in a meaningful way. Whether you are a beginner or looking
              to deepen your understanding, we are here to guide you every step
              of the way on this spiritual journey. Join us in our commitment to
              spreading the light of the Quran worldwide.
            </p>
          </div>

          <div className="stats w-full grid grid-cols-3 gap-[8px]">
            <Stats number={2} label="Years of Experience" />
            <Stats number={100} label="Teachers" />
            <Stats number={300} label="Students " />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
