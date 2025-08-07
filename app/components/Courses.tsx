"use client";
import React, { useEffect, useRef } from "react";
import Course from "./Course";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { courses, landingCourses } from "../data";
import { usePathname } from "next/navigation";
gsap.registerPlugin(ScrollTrigger);

const Courses = () => {
  const location = usePathname();
  const path = usePathname();
  const coursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const courses = coursesRef.current?.children;
    if (courses) {
      gsap.from(courses, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: coursesRef.current,
          start: "top 80%",
          end: "bottom 20%",
          markers: false, // Enable for debugging
        },
      });
    }
  }, []);

  return (
    <section
      id="courses-section"
      className={`p-[25px] md:p-[50px] 
         ${
           location === "/" ? "bg-background text-foreground" : "bg-background"
         } 
`}
    >
      <div
        className={`heading text-center
          
          
          ${location === "/courses" ? "!mt-[72px]" : ""}`}
      >
        <p className="text-sm lg:text-base w-full md:w-1/2 mx-auto">
          At Iqra Quran Institute, we provide a range of courses designed to
          cater to students of all ages and levels. Our goal is to ensure a
          comprehensive and enriching learning experience tailored to your
          individual needs.
        </p>
        <h2 className={`text-4xl font-bold ${path === "/" ? "text-foreground" : ""}`}>
          Our Courses
        </h2>
      </div>

      <div
        className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[16px] mt-[16px]"
        ref={coursesRef}
      >
        {location === "/"
          ? courses.map((c) => (
              <Course
                id={c.id}
                key={c.title}
                image={c.image}
                title={c.title}
                description={c.description}
                category={c.category}
              />
            ))
          : landingCourses.map((c) => (
              <Course
                id={c.id}
                key={c.title}
                image={c.image}
                title={c.title}
                description={c.description}
                category={c.category}
              />
            ))}
      </div>
    </section>
  );
};

export default Courses;
