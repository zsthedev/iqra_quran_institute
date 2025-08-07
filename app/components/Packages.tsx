"use client";
import React from "react";
import Package from "./Package";
import { landingPackages, packages } from "../data";
import { usePathname } from "next/navigation";

const Packages = () => {
  const location = usePathname();
  return (
    <section
      id="packages-section"
      className={`p-[25px] md:p-[50px]
        
                 ${
                   location === "/"
                     ? "bg-foreground text-background"
                     : "bg-foreground text-background"
                 } 
${location === "/packages" ? "min-h-screen !mb-[16px]" : ""} `}
    >
      <div
        className={`heading flex flex-col gap-[8px] ${
          location === "/packages" ? "mt-[72px]" : ""
        }`}
      >
        <h2
          className={`${
            location === "/" ? "!text-background" : "!text-background"
          }`}
        >
          Our Packages
        </h2>
        <p>
          At Iqra Quran Institute, we offer flexible and affordable packages to
          suit your learning needs and schedule. Choose a plan that works best
          for you or your family and embark on a <br /> transformative journey
          of Quranic learning.
        </p>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] mt-[25px]`}
      >
        {location === "/" || location === "/packages"
          ? packages.map((p) => (
              <Package
                key={p.id}
                id={p.id}
                price={p.price}
                label={p.label}
                description={""}
                features={p.features}
                pricing={p.pricing}
              />
            ))
          : landingPackages.map((p) => (
              <Package
                key={p.id}
                id={p.id}
                price={p.price}
                label={p.label}
                description={""}
                features={p.features}
                pricing={p.pricing}
              />
            ))}
      </div>
    </section>
  );
};

export default Packages;
