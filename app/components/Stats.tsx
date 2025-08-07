import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

type StatsProps = {
  number: number;
  label: string;
};

const Stats = ({ number, label }: StatsProps) => {
  const numberRef = useRef<HTMLParagraphElement>(null);
  const path = usePathname();
  useEffect(() => {
    if (!numberRef.current) return;

    const animateNumber = gsap.fromTo(
      numberRef.current,
      { innerText: 0 },
      {
        innerText: number,
        duration: 2,
        ease: "power1.out",
        scrollTrigger: {
          trigger: numberRef.current,
          start: "top bottom-=100", // Adjust as needed
          toggleActions: "play none none none",
        },
        snap: { innerText: 1 },
        onUpdate: function () {
          if (numberRef.current) {
            numberRef.current.innerText =
              Math.floor(parseFloat(numberRef.current.innerText)).toString() +
              "+";
          }
        },
      }
    );

    return () => {
      animateNumber.kill();
    };
  }, [number]);

  return (
    <div
      className={`w-full border rounded-md ${
        path === "/" ? "border-background" : "border-foreground"
      } p-[8px] text-center h-[120px] xl:min-h-[200px] flex justify-center items-center flex-col`}
    >
      <p
        ref={numberRef}
        className="text-4xl xl:text-7xl font-melodrama font-[600]"
      >
        0
      </p>
      <p className="text-xs xl:text-base">{label}</p>
    </div>
  );
};

export default Stats;
