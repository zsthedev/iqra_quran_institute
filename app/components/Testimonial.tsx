import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";

type TestimonialProps = {
  image: string;
  name: string;
  review: string;
  stars: number;
};

const Testimonial = ({ image, name, review, stars }: TestimonialProps) => {
  const path = usePathname();

  return (
    <div
      className={`w-full border ${
        path === "/" ? "border-background" : "border-foreground"
      } rounded-md p-[16px] flex flex-col gap-[16px]`}
    >
      <div className="w-full flex gap-[8px] items-center">
        <Image
          src={image}
          alt=""
          width={72}
          height={72}
          className="object-cover object-center border border-foreground rounded-full overflow-hidden w-[72px] h-[72px]"
        />
        <p className={`text-2xl font-melodrama font-[600] ${path == "/" ? "text-background" : "text-foreground"}`}>
          {name}
        </p>
      </div>

      <p>{review}</p>

      <div className="stars flex gap-[4px]">
        {Array.from({ length: stars }, (_, index) => (
          <span key={index} className="text-yellow-500 text-xl">
            ★
          </span>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
