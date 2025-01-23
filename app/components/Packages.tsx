import React from "react";
import Package from "./Package";

const Packages = () => {
  return (
    <section className="w-full px-5 py-3">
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
          description="2 Classes per Week"
          features={["$30 USA & Others", "£20 UK", "€25 Europe"]}
        />

        <Package
          id={"1"}
          price={100}
          label="PLAN B"
          description="3 Classes per Week"
          features={["$45 USA & Others", "£30 UK", "€45 Europe"]}
        />

        <Package
          id={"1"}
          price={150}
          label="PLAN C"
          description="4 Classes per Week"
          features={["$60 USA & Others", "£40 UK", "€50 Europe"]}
        />

        <Package
          id={"1"}
          price={150}
          label="PLAN D"
          description="5 Classes per Week"
          features={["$75 USA & Others", "£50 UK", "€60 Europe"]}
        />

        <Package
          id={"1"}
          price={150}
          label="PLAN E"
          description="6 Classes per Week"
          features={["$85 USA & Others", "£60 UK", "€70 Europe"]}
        />
      </div>
    </section>
  );
};

export default Packages;
