import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";

type WorkProps = {
  icon: string; // URL for the icon
  title: string; // Title of the work item
  description: string; // Description of the work item
};

const Work = ({ icon, title, description }: WorkProps) => {
  const path = usePathname();

  return (
    <div
      className={`work w-full rounded-md border p-[16px] flex flex-col gap-[8px] `}
    >
      <div className="w-[56px] h-[56px] bg-background rounded-full flex items-center justify-center">
        <Image
          src={icon}
          alt=""
          width={24}
          height={24}
          className="object-cover object-center w-[42px] h-[42px]"
        />
      </div>
      <h2 className={`${path ===  "/register" ? "text-background" : "text-foreground"} text-3xl font-melodrama font-[500] `}>
        {title}
      </h2>
      <p>{description}</p>
    </div>
  );
};

export default Work;
