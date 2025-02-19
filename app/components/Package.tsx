import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import React from "react";

type PackageProps = {
  id: string;
  price: number | string;
  label: string;
  description: string;
  features: Array<string>;
  pricing?: Array<{ currency: string; flag: string }>;
};

const Package = ({
  id,
  label,
  description,
  features,
  pricing,
}: PackageProps) => {
  const path = usePathname();

  return (
    <div
      className={`w-full border ${
        path === "/" ? "border-foreground" : "border-background"
      } rounded-lg p-[16px] flex flex-col gap-[16px]`}
    >
      <div>
        <p className="text-4xl font-melodrama font-[500] mb-[8px]">{label}</p>
        <p>{description}</p>
      </div>

      <ul className="text-[16px] font-poppins font-[500] flex flex-col gap-[8px]">
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      {pricing && (
        <div className="flex flex-col gap-[8px]">
          {pricing.map((item, index) => (
            <div key={index} className="flex items-center gap-[8px]">
              <Image className="rounded-full object-cover object-center" src={item.flag} alt="flag" width={20} height={15} />
              <span>{item.currency}</span>
            </div>
          ))}
        </div>
      )}

      <Link
        href={"#contact-section"}
        id={id}
        className={`primary_btn ${
          path === "/"
            ? "!bg-foreground !text-background"
            : "!bg-background !text-foreground"
        } !w-full mt-[16px]`}
      >
        Buy Now
      </Link>
    </div>
  );
};

export default Package;
