"use client";
import Link from "next/link";
import React from "react";
import Works from "../components/Works";
import AboutUs from "../components/AboutUs";
import Courses from "../components/Courses";
import Testimonials from "../components/Testimonials";
import Packages from "../components/Packages";
import Contact from "../components/Contact";

const page = () => {
  return (
    <main className="max-w-[1920px] mx-auto">
      <section
        id="home-section"
        className="w-full md:min-h-screen bg-foreground text-background flex flex-col p-[25px] md:p-[50px]"
      >
        <div className="heading flex w-full flex-col text-center gap-[16px] mt-[72px]">
          <h1
            id="hero-header"
            className="text-3xl mt-[16px] md:text-5xl font-melodrama text-center font-[500]"
          >
            Illuminate Your Path with the <br /> Teachings of the Quran
          </h1>
          <p id="hero-paragraph" className="text-sm md:text-base">
            At Iqra Quran Institute, we provide comprehensive Quranic education
            for all ages, focusing on proper recitation, memorization, and
            understanding. <br /> Join our journey to nurture spirituality,
            build character, and achieve a deeper connection with the divine
            message.
          </p>

          <div className="actions">
            <Link href={"/register"} className="primary_btn mr-[8px]">
              Free Trial
            </Link>
            <Link
              href={"#courses-section"}
              className="primary_btn border border-background !bg-foreground !text-background !w-fit hover:!text-foreground hover:!border-none"
            >
              View Courses
            </Link>
          </div>
        </div>

        <div className="video-container w-[95%] md:w-[80%] md:h-full my-[16px] mx-auto rounded-lg overflow-hidden relative">
          <video
            src={"/video.mp4"}
            className="w-full h-full object-cover object-center"
            autoPlay={true}
            muted={true}
            loop={true}
          ></video>

          <div className="overlay w-full h-full absolute top-0 left-0 bg-foreground opacity-60"></div>
        </div>
      </section>
      <Works />
      <AboutUs />
      <Courses />
      <Packages />
      <Testimonials />
      <Contact />
    </main>
  );
};

export default page;
