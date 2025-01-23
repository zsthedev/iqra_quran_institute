"use client";
import React, { useEffect, useRef } from "react";
import Course from "./Course";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Courses = () => {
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
          scrub: true,
          markers: false, // Enable for debugging
        },
      });
    }
  }, []);

  return (
    <section className="py-3 px-5">
      <div className="heading text-center mt-[16px]">
        <h2 className="text-4xl font-bold mb-3">Courses</h2>
        <p className="text-sm lg:text-base">
          At Iqra Quran Institute, we provide a range of courses designed to
          cater to students of all ages and levels. Our goal is to ensure a
          comprehensive and enriching learning experience tailored to your
          individual needs.
        </p>
      </div>

      <div
        className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] my-[16px]"
        ref={coursesRef}
      >
        <Course
          image={"/about_image.jpg"}
          title="Beginner's Course"
          category="Beginner"
          description="This course is ideal for beginners who are just starting their journey with the Quran."
        />
        <Course
          image={"/about_image.jpg"}
          title="Intermediate Course"
          category="Intermediate"
          description="This course is perfect for students who have basic knowledge and want to deepen their understanding."
        />
        <Course
          image={"/about_image.jpg"}
          title="Advanced Course"
          category="Advanced"
          description="This course is tailored for advanced learners aiming to master Quranic studies."
        />
        <Course
          image={"/about_image.jpg"}
          title="Tajweed Course"
          category="Specialized"
          description="Learn the rules of Tajweed and improve your recitation skills with this specialized course."
        />
      </div>
    </section>
  );
};

export default Courses;
