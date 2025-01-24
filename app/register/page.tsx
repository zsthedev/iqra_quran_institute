"use client";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import Courses from "../components/Courses";
import Works from "../components/Works";
import AboutUs from "../components/AboutUs";
import Packages from "../components/Packages";
import Testimonials from "../components/Testimonials";
import Link from "next/link";
import Contact from "../components/Contact";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import Select from "react-select";
import countryList from "react-select-country-list";
import { styles } from "../selectStyle";
const Page = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [value, setValue] = useState("");
  const options = useMemo(() => countryList().getData(), []);
  const [loading, setLoading] = useState(false);

  const changeHandler = (value) => {
    setValue(value);
  };

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !name || !message || !phone || !value) {
      return toast.error("Please enter all fields");
    }

    const templateParams = {
      from_email: email,
      message: `Name: ${name},
        Country: ${value.label}
        Phone: ${phone}
        Message: ${message}
        `,
    };
    setLoading(true);
    emailjs
      .send("service_4gfmyh9", "template_vevvn1m", templateParams, {
        publicKey: "cky75sfuShzEQk9CX",
      })
      .then(
        () => {
          toast.success("Message sent successfully");
          setLoading(false);
        },
        (err) => {
          toast.error(err);
          setLoading(true);
        }
      );
  };
  return (
    <main className="overflow-x-hidden">
      <section className="w-full md:h-screen">
        <div className="nav-container hidden py-[16px] px-[16px] md:flex items-center justify-between w-full fixed z-50 bg-foreground">
          <div className="logo flex items-center gap-[8px]">
            <Image width={56} height={56} src={"logo.svg"} alt="Logo" />
            <p className="font-melodrama text-white text-2xl sm:text-3xl font-[500]">
              Iqra Quran Institute
            </p>
          </div>

          <div className="links text-white hidden sm:flex items-start gap-[16px]">
            <Link
              href={""}
              className="flex items-center gap-[8px] text-background"
            >
              <div className="flag w-[36px] h-[36px] rounded-full bg-red-200">
                <Image src={"/usa.png"} alt="" width={36} height={36} />
              </div>
              <p>923165296678</p>
            </Link>

            <Link
              href={""}
              className="flex items-center gap-[8px] text-background"
            >
              <div className="flag w-[36px] h-[36px] rounded-full">
                <Image src={"/uk.png"} alt="" width={36} height={36} />
              </div>
              <p>923165296678</p>
            </Link>
          </div>
        </div>

        <div className="mobile-nav visible md:hidden w-full bg-foreground p-[16px] flex flex-col items-center">
          <div className="logo flex items-center gap-[8px]">
            <Image width={36} height={36} src={"logo.svg"} alt="Logo" />
            <p className="font-melodrama text-white text-2xl sm:text-3xl font-[500]">
              Iqra Quran Institute
            </p>
          </div>

          <div className="numbers w-full flex items-center justify-center mt-[8px] gap-[16px]">
            <Link
              href={""}
              className="flex items-center gap-[8px] text-background"
            >
              <Image src={"/usa.png"} alt="" width={24} height={24} />
              <p>923165296678</p>
            </Link>
            <Link
              href={""}
              className="flex items-center gap-[8px] text-background"
            >
              <Image src={"/uk.png"} alt="" width={24} height={24} />
              <p>923165296678</p>
            </Link>
          </div>
        </div>

        <div className="video-container w-full h-[90vh] bg-foreground md:bg-white md:h-full overflow-hidden relative">
          <video
            className="w-full h-full object-center object-cover "
            src="video.mp4"
            autoPlay
            loop
            muted
          ></video>

          <div className="overlay bg-gradient-to-r w-full h-full absolute top-0 left-0 from-[#162614] via-[#162614] to-[#1626144f] flex items-center justify-center">
            <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 bg-[url('/pattern.svg')]">
              <div className="p-[16px] sm:p-[32px] w-full flex flex-col justify-center items-center lg:items-start gap-[16px]">
                <h1 className="text-white font-poppins font-[600] text-3xl sm:text-5xl lg:text-6xl text-center lg:text-left leading-[40px] sm:leading-[60px] lg:leading-[70px]">
                  Register Today For 3 <br /> Days{" "}
                  <span className="bg-gradient-to-r from-green-400 to-teal-600 text-transparent bg-clip-text font-extrabold">
                    Free Trial
                  </span>{" "}
                  Class
                </h1>
                <p className="hidden md:visible text-background w-[90%] sm:w-[80%] lg:w-[80%] text-white text-center lg:text-left">
                  Submit the form now to gain access to our comprehensive
                  Quranic education, designed to nurture spirituality, build
                  character, and deepen your connection with the divine
                  teachings.
                </p>

                <p className="text-background text-center visible md:hidden">
                  Experience our teaching methods and spiritual guidance by
                  signing up for your free trial class today.
                </p>

                <Link
                  className="hidden md:inline-block bg-gradient-to-r from-green-400 to-teal-600  w-fit p-[12px] rounded-md font-semibold"
                  href={"#contact-section"}
                >
                  Get Free Trial Now
                </Link>
              </div>

              <div className=" md:p-[32px] p-[16px] flex flex-col justify-center md:items-end">
                <form
                  onSubmit={sendEmail}
                  action=""
                  className="w-full p-[16px] bg-white rounded-lg flex flex-col gap-[16px] mb-[32px]"
                >
                  <h2 className="text-foreground text-2xl font-bold !mb-0 font-poppins hidden md:visible">
                    Join Our Free Trial
                  </h2>
                  <p className="text-foreground hidden md:visible">
                    Experience our teaching methods and spiritual guidance by
                    signing up for your free trial class today.
                  </p>

                  <label htmlFor="" className="w-full">
                    <span className="inline-block mb-[4px]">Name</span>
                    <input
                      className="w-full p-[12px] bg-transparent border border-foreground rounded-md text-foreground outline-none"
                      type="text"
                      placeholder="Enter Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>

                  <label htmlFor="">
                    <span>Country</span>
                    <Select
                      styles={styles}
                      options={options}
                      value={value}
                      onChange={changeHandler}
                      placeholder={"Choose Country"}
                      isClearable
                    />
                  </label>

                  <label htmlFor="" className="w-full">
                    <span className="inline-block mb-[4px]">Phone Number</span>
                    <input
                      className="w-full p-[12px] bg-transparent border border-foreground rounded-md text-foreground outline-none"
                      type="text"
                      placeholder="Enter Your Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>

                  <label htmlFor="" className="w-full">
                    <span className="inline-block mb-[4px]">Email</span>
                    <input
                      className="w-full p-[12px] bg-transparent border border-foreground rounded-md text-foreground outline-none"
                      type="text"
                      placeholder="Enter Your Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>

                  <label htmlFor="" className="w-full">
                    <span className="inline-block mb-[4px]">Comments</span>
                    <textarea
                      className="w-full p-[12px] bg-transparent border border-foreground rounded-md text-foreground outline-none resize-none"
                      placeholder="Add any additional comments"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                  </label>

                  <button className="p-[12px] bg-foreground text-background rounded-md">
                    Apply Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Courses />
      <Works />
      <AboutUs />
      <Packages />
      <Testimonials />
      <Contact />
    </main>
  );
};

export default Page;
