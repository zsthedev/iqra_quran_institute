"use client";
import React from "react";
import dynamic from "next/dynamic"; // Import next/dynamic
import Link from "next/link";

// Dynamically import Lottie with SSR disabled
const Lottie = dynamic(() => import("lottie-react"), {
  ssr: false, // Disable server-side rendering
});

import thanks_animation from "../../public/thanks_animation.json";

const Page = () => {
  return (
    <section className="w-full h-screen bg-[#fffae6] flex items-center justify-center max-w-[1920px] mx-auto">
      <div className="thanks-container w-[400px] bg-white p-[16px] rounded-lg flex flex-col">
        <div>
          <Lottie animationData={thanks_animation} loop={true} />
        </div>

        <p className="text-center mb-[16px]">
          Thanks for submitting your query we will get back to you as soon as
          possible
        </p>

        <Link
          className="bg-foreground text-background p-3 text-center rounded-md"
          href={"/"}
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default Page;
