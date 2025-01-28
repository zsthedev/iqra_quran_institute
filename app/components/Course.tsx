import Image from "next/image";
import React from "react";

type CourseProps = {
  image: string;
  title: string;
  category: string;
  description: string;
};

const Course = ({ image, title, category, description }: CourseProps) => {
  return (
    <div className="w-full border border-foreground rounded-lg p-[16px]">
      <Image
        src={image}
        alt="Course Image"
        width={500}
        height={500}
        className="w-full h-[200px] sm:h-[250px] lg:h-[300px] rounded-lg object-cover object-center"
      />
      <p className="flex w-full justify-between items-center my-[8px]">
        <span className="text-lg lg:text-2xl font-semibold">{title}</span>
        <span className="text-sm lg:text-base">{category}</span>
      </p>
      <p className="text-sm lg:text-base line-clamp-6">{description}</p>
    </div>
  );
};

export default Course;
