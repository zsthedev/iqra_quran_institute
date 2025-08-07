import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

type CourseProps = {
  id: string;
  image: string;
  title: string;
  category: string;
  description: string;
};

const Course = ({ id, image, title, description }: CourseProps) => {
  const path = usePathname();
  return (
    <div
      className={`w-full border rounded-lg p-4 flex flex-col h-full ${
        path === "/" ? "border-foreground" : " border-foreground"
      }`}
    >
      <Image
        src={image}
        alt="Course Image"
        width={500}
        height={500}
        className="w-full h-[150px] sm:h-[200px] lg:h-[250px] rounded-lg object-cover object-center"
      />
      <div className="flex-grow">
        <p className="w-full my-2">
          <span className="text-lg lg:text-2xl font-semibold">{title}</span>
        </p>
        <p className="text-sm lg:text-base line-clamp-6">{description}</p>
      </div>
      <Link
        className={`w-full !mt-3 inline-block ${
          path === "/register"
            ? "hidden"
            : path === "/"
            ? "bg-foreground text-background"
            : "bg-foreground text-white"
        }  text-center p-3 rounded-md mt-auto`}
        href={`/courses/${id}`}
      >
        Read More
      </Link>
    </div>
  );
};

export default Course;
