import Link from "next/link";
import React from "react";

type packageProps = {
  id: string;
  price: number | string;
  label: string;
  description: string;
  features: Array<string>;
};
const Package = ({ id, label, description, features }: packageProps) => {
  return (
    <div className="w-full border border-foreground rounded-lg p-[16px] flex flex-col gap-[16px]">
      <div>
        {/* <p className="font-melodrama font-[600]">${price}</p> */}
        <p className="text-4xl font-melodrama font-[500] mb-[8px]">{label}</p>
        <p>{description}</p>
      </div>

      <ul className="text-[16px] font-poppins font-[500] flex flex-col gap-[8px]">
        {features.map((f, index) => (
          <li key={index}>{f}</li>
        ))}
      </ul>

      <Link
        href={"#contact-section"}
        id={id}
        className="primary_btn !text-background !bg-foreground !w-full mt-[16px]"
      >
        Buy Now
      </Link>
    </div>
  );
};

export default Package;
