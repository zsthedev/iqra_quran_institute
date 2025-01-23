import React from "react";
import Package from "./Package";

const Packages = () => {
  return (
    <section id="packages-section" className="w-full px-5 py-3">
      <div className="heading flex flex-col gap-[8px]">
        <h2>Our Packages</h2>
        <p>
          At Iqra Quran Institute, we offer flexible and affordable packages to
          suit your learning needs and schedule. Choose a plan that works best
          for you or your family and embark on a <br /> transformative journey
          of Quranic learning.
        </p>
      </div>

      <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] my-[16px]">
        <Package
          id={"1"}
          price={50}
          label="Plan A"
          description=""
          features={[
            "08 Classes Per Month",
            "02 Classes Per Week",
            "30 Minutes Per Class",
            "$ 30 USD",
            "£ 25 GBP",
            "$ 45 CAD",
            "€ 30 EUR",
            "$ 50 AUD",
          ]}
        />

        <Package
          id={"1"}
          price={100}
          label="PLAN B"
          description=""
          features={[
            "12 Classes Per Month",
            "03 Classes Per Week",
            "30 Minutes Per Class",
            "$ 45 USD",
            "£ 36 GBP",
            "$ 65 CAD",
            "€ 45 EUR",
            "$ 70 AUD",
          ]}
        />

        <Package
          id={"1"}
          price={150}
          label="PLAN C"
          description=""
          features={[
            "16 Classes Per Month",
            "04 Classes Per Week",
            "30 Minutes Per Class",
            "$ 60 USD",
            "£ 50 GBP",
            "$ 85 CAD",
            "€ 60 EUR",
            "$ 95 AUD",
          ]}
        />

        <Package
          id={"1"}
          price={150}
          label="PLAN D"
          description=""
          features={[
            "20 Classes Per Month",
            "05 Classes Per Week",
            "30 Minutes Per Class",
            "$ 75 USD",
            "£ 60 GBP",
            "$ 105 CAD",
            "€ 72 EUR",
            "$ 120 AUD",
          ]}
        />

        <Package
          id={"1"}
          price={150}
          label="PLAN E"
          description=""
          features={[
            "20 Classes Per Month",
            "05 Classes Per Week",
            "1 Hour Per Class",
            "$ 85 USD",
            "£ 70 GBP",
            "$ 122 CAD",
            "€ 80 EUR",
            "$ 135 AUD",
          ]}
        />
      </div>
    </section>
  );
};

export default Packages;
