import React, { useEffect, useRef, useState } from "react";
import Testimonial from "./Testimonial";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { testimonials } from "../data";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<HTMLElement>(null);

  const handleNext = () => {
    if (currentSlide < 4) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    sliderRef.current.swiper.slideTo(currentSlide, 500, false);
  }, [currentSlide]);

  const path = usePathname();

  return (
    <section
      className={`w-full p-[25px] md:p-[50px] ${
        path === "/" ? "bg-background text-foreground" : "bg-background"
      }`}
    >
      <div className="heading mt-[16px] flex flex-col gap-[8px] md:gap-0  md:flex-row items-start justify-between">
        <div>
          <h2 className={`${path === "/" ? "text-foreground" : ""}`}>
            Testimonials
          </h2>
          <p>
            At Iqra Quran Institute, we provide a range of courses designed to
            cater to students of all ages and levels. Our goal is to ensure a{" "}
            <br />
            comprehensive and enriching learning experience tailored to your
            individual needs.
          </p>
        </div>

        <div className="arrows flex items-center gap-[16px]">
          <button
            onClick={handlePrevious}
            className={`arrow w-[56px] h-[56px] rounded-full border ${
              path == "/" ? "!bg-background" : "border-foreground"
            } flex items-center justify-center`}
          >
            <Image
              className="rotate-180"
              src={"/arrow.svg"}
              height={24}
              width={24}
              alt="arrows"
            ></Image>
          </button>
          <button
            onClick={handleNext}
            className={`arrow w-[56px] h-[56px] rounded-full border ${
              path == "/" ? "!bg-background" : "border-foreground"
            } flex items-center justify-center`}
          >
            <Image
              src={"/arrow.svg"}
              height={24}
              width={24}
              alt="arrows"
            ></Image>
          </button>
        </div>
      </div>

      <div className="mt-[30px] hidden xl:block">
        <Swiper
          ref={sliderRef}
          spaceBetween={25}
          slidesPerView={4}
          onSlideChange={() => console.log("slide change")}
          className="mySwiper"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <Testimonial
                image={t.image}
                name={t.name}
                review={t.review}
                stars={t.stars}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="mt-[30px] visible md:hidden">
        <Swiper
          ref={sliderRef}
          spaceBetween={25}
          slidesPerView={1}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <Testimonial
                image={t.image}
                name={t.name}
                review={t.review}
                stars={t.stars}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
