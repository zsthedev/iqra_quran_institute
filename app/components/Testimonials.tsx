import React from "react";
import Testimonial from "./Testimonial";

const Testimonials = () => {
  return (
    <section className="w-full min-h-[50vh] px-5 py-3">
      <div className="heading mt-[16px]">
        <h2>Testimonials</h2>
        <p>
          At Iqra Quran Institute, we provide a range of courses designed to
          cater to students of all ages and levels. Our goal is to ensure a{" "}
          <br />
          comprehensive and enriching learning experience tailored to your
          individual needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[16px] my-[16px]">
        <Testimonial
          image={"/about_image.jpg"}
          name="Shahzaib Khan"
          review="At Iqran Quran Institute, we provide a range of courses designed to cater to students of all ages and levels. Our goal is to ensure a comprehensive and enriching learning experience tailored to your individual needs."
          stars={4}
        />

        <Testimonial
          image={"/about_image.jpg"}
          name="Shahzaib Khan"
          review="At Iqran Quran Institute, we provide a range of courses designed to cater to students of all ages and levels. Our goal is to ensure a comprehensive and enriching learning experience tailored to your individual needs."
          stars={1}
        />

        <Testimonial
          image={"/about_image.jpg"}
          name="Shahzaib Khan"
          review="At Iqran Quran Institute, we provide a range of courses designed to cater to students of all ages and levels. Our goal is to ensure a comprehensive and enriching learning experience tailored to your individual needs."
          stars={3}
        />

        <Testimonial
          image={"/about_image.jpg"}
          name="Shahzaib Khan"
          review="At Iqran Quran Institute, we provide a range of courses designed to cater to students of all ages and levels. Our goal is to ensure a comprehensive and enriching learning experience tailored to your individual needs."
          stars={5}
        />
      </div>
    </section>
  );
};

export default Testimonials;
