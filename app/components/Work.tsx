import Image from "next/image";
import React from "react";
import { usePathname } from "next/navigation";

type WorkProps = {
  icon: string; // URL for the icon
  title: string; // Title of the work item
  description: string; // Description of the work item
};

const Work = ({ icon, title, description }: WorkProps) => {
  const pathname = usePathname();
  const isRegisterPage = pathname === "/registert";

  return (
    <div
      className={`work w-full rounded-md border p-[16px] flex flex-col gap-[8px] ${
        isRegisterPage
          ? "border-background text-background"
          : "border-foreground text-foreground"
      }`}
    >
      <Image
        src={icon}
        alt=""
        width={56}
        height={56}
        className="object-cover object-center w-[56px] h-[56px]"
      />
      <h2 className="text-3xl font-melodrama font-[500]">{title}</h2>
      <p>{description}</p>
    </div>
  );
};

export default Work;
