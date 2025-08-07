"use client";
import React, { useEffect } from "react";
import Work from "./Work";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const Works = () => {
  const pathname = usePathname();
  const isRegisterPage = pathname === "/register";

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top 50%", // Animation starts when section is halfway in the viewport
      },
    });

    tl.from(".work", {
      y: -100,
      opacity: 0,
      stagger: 0.2, // Delay between each animation
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  return (
    <section
      className={`w-full flex flex-col justify-center items-center work-section p-[25px] md:p-[50px] ${
        isRegisterPage ? "!bg-foreground !text-background" : "!bg-background !text-foreground"
      }`}
    >
      <div className="heading text-center mt-4">
        <h2 className="text-4xl font-semibold text-background">How it Works</h2>
        <p className="mt-2 text-sm md:text-base max-w-2xl">
          We make the process of learning the Holy Quran online simple and
          efficient. Follow these three easy steps to begin your journey with
          us:
        </p>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-[25px]">
        <Work
          icon="/inquiry.svg"
          title="Send Inquiry"
          description="Interested in learning with us? Fill out the inquiry form, and our team will get back to you promptly. Share your preferences, such as the course you’re interested in, suitable timings, and your location."
        />
        <Work
          icon="/class.svg"
          title="Trial Class"
          description="Experience our teaching methods firsthand with a free trial class. You’ll get a chance to interact with our professional tutors and explore our interactive online learning platform."
        />
        <Work
          icon="/admission.svg"
          title="Take Admission"
          description="If you’re satisfied with the trial, proceed to admission and become a part of the Iqra Quran Institute family. Select a course plan, finalize your schedule, and embark on your journey to mastering the Holy Quran."
        />
      </div>
    </section>
  );
};

export default Works;
