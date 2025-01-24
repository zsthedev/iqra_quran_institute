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
          markers: false, // Enable for debugging
        },
      });
    }
  }, []);

  return (
    <section id="courses-section" className="py-3 px-5">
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
          image={"/noorani_qaida.webp"}
          title="Learn Noorani Qaida"
          category="Beginner"
          description="The Noorani Qaida course is designed for kids starting to learn the Quran, teaching basic Quran reading and fundamental rules."
        />
        <Course
          image={"/quran_reading.jpg"}
          title="Onlie Quran Reading"
          category="Intermediate"
          description="Students can learn Quran reading with tajweed online from trained tutors, using a structured, step-by-step approach at home."
        />
        <Course
          image={"/quran_with_tajweed.jpg"}
          title="Learn Quran with Tajweed"
          category="Advanced"
          description="The Quran Reading course is for Muslims of all ages who want to learn to read the Quran with proper Tajweed through structured online lessons."
        />
        <Course
          image={"/quran_memorization.jpg"}
          title="Complete Quran Memorization"
          category="Specialized"
          description="Our experienced Quran tutors use simple, effective techniques to help students, including school children, memorize the Quran online. Join this course to memorize the full Quran or specific Surahs."
        />
        <Course
          image={"/about_image.jpg"}
          title="Quran Translation And Tafseer"
          category="Specialized"
          description="Explore Tafseer, Quran translation, Hadiths, grammar, and word meanings in this online course. Gain a clear and deep understanding of ALLAH's commands."
        />
        <Course
          image={"/about_image.jpg"}
          title="Basic Islamic Knowledge"
          category="Specialized"
          description="Eonlinequran offers a course for children to learn hadith, supplications, and Kalams, helping them align their daily routines with Islamic values."
        />
        <Course
          image={"/about_image.jpg"}
          title="Quran classes for kids & Sisters"
          category="Specialized"
          description="Our program provides flexible classes for children and sisters, taught by qualified male and female instructors to meet their individual learning needs."
        />{" "}
        <Course
          image={"/about_image.jpg"}
          title="Learn Arabic Online"
          category="Specialized"
          description="Becoming a member of E Online Quran makes it effortless to learn Arabic online. Our online Arabic lessons are specifically crafted to help learners comprehend the translation of the Holy Quran, ensuring that everyone can learn and benefit."
        />{" "}
        <Course
          image={"/about_image.jpg"}
          title="Learn prayer (Salah)"
          category="Specialized"
          description="Our course is tailored to teach children and new Muslims how to perform Salah and recite the words of Allah in Arabic, in a straightforward and time-efficient manner. It is designed with simplicity in mind to make learning these important aspects of Islam easy and accessible."
        />
      </div>
    </section>
  );
};

export default Courses;
