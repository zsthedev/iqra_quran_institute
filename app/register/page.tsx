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
import { useRouter } from "next/navigation";
const Page = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const options = useMemo(() => countryList().getData(), []);
  const [loading, setLoading] = useState(false);

  interface CountryOption {
    label: string; // Display name of the country
    value: string; // Country code (ISO)
  }

  const [value, setValue] = useState<CountryOption | null>(null);

  const handleChange = (selected: CountryOption | null) => {
    setValue(selected);
    console.log(value);
  };
  const router = useRouter();

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !name || !phone) {
      return toast.error("Please enter all fields");
    }

    const templateParams = {
      from_email: email,
      message: `Name: ${name},
        Country: ${value?.label || "Nill"}
        Phone: ${phone}
        Message: ${message || "Nill"}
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
          router.push("/thanks");
        },
        (err) => {
          toast.error(err);
          setLoading(true);
        }
      );
  };
  return (
    <main className="overflow-x-hidden max-w-[1920px] mx-auto">
      <nav className="z-[50] w-full flex flex-col md:flex-row justify-center md:justify-between items-center bg-foreground h-[110px] md:h-[75px] px-[25px] md:px-[50px] fixed top-0 left-0">
        <div className="logo flex items-center gap-[8px] text-background font-melodrama font-[600] text-2xl">
          <Image src={"/logo.svg"} width={48} height={48} alt="logo"></Image>
          <p>Iqra Quran Institute</p>
        </div>
        <div className="numbers text-background flex items-center gap-[16px]">
          <div className="number flex items-center gap-[8px]">
            <Link
              className="bg-yellow-50 text-foreground px-3 py-2 rounded-md flex items-center gap-[8px] mt-2"
              href={"https://wa.me/+18186904685"}
            >
              <Image src={"/phone.svg"} alt="Phone" width={24} height={24} />
              <p className="">+18186904685</p>
            </Link>
          </div>
        </div>
      </nav>

      <section className="w-full h-[90vh] md:min-h-[130vh] xl:min-h-[110vh] 2xl:min-h-[100vh]  mt-[110px] md:mt-[75px] relative">
        <div className="video-container w-full h-full">
          <video
            src={"/video.mp4"}
            muted={true}
            autoPlay={true}
            loop={true}
            className="w-full h-full object-cover object-center"
          ></video>
        </div>
        <div className="gradient-overlay absolute top-0 left-0 bg-gradient-to-r from-[#0e250d73]  via-foreground to-foreground w-full h-full"></div>
        <div className="pattern w-full h-full bg-[url(/pattern.svg)] bg-contain bg-center top-0 left-0 absolute"></div>

        <div className="content absolute top-0 left-0 w-full h-full p-[25px] md:p-[50px] flex flex-col gap-[16px] md:gap-0 md:flex-row items-center justify-center md:justify-between">
          <div className="w-full md:w-[49%] md:h-full text-background flex flex-col justify-center">
            <h1 className="text-4xl text-center md:text-left xl:text-5xl 2xl:text-6xl font-[600] xl:leading-[4rem] 2xl:leading-[4.2rem]">
              Register Today for 3 <br /> Days{" "}
              <span className="bg-gradient-to-r from-green-400 to-teal-600 text-transparent bg-clip-text font-extrabold">
                Free Trial
              </span>{" "}
              Now
            </h1>
            <p className="block text-center mt-[8px] md:hidden">
              Experience our teaching methods and spiritual guidance by signing
              up for your free trial class today.
            </p>
            <p className="mt-[8px] hidden md:block">
              Best online quran classes for kids and adults men and women
            </p>
            <Link
              className="!hidden md:!block primary_btn !w-fit mt-[16px] !bg-gradient-to-r from-green-400 to-teal-600 font-[500]"
              href={"#contact"}
            >
              Get Free Trial Now
            </Link>
          </div>

          <div className="w-full md:w-[49%] flex flex-col justify-center items-center md:items-end  mx-auto">
            <form
              onSubmit={sendEmail}
              action=""
              className="w-full max-w-[400px] 2xl:w-[600px] p-[16px] bg-white/80 rounded-lg flex flex-col gap-[16px]"
            >
              <h2 className="text-foreground text-2xl font-bold !mb-0 font-poppins hidden md:block">
                Join Our Free Trial
              </h2>
              <p className="text-foreground hidden md:block">
                Experience our teaching methods and spiritual guidance by
                signing up for your free trial class today.
              </p>

              <label htmlFor="" className="w-full">
                {/* <span className="inline-block mb-[4px]">Name</span> */}
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-[12px] border border-foreground/20  rounded-md text-foreground outline-none"
                  type="text"
                  placeholder="Enter Your Name"
                />
              </label>

              <label htmlFor="" className="w-full">
                {/* <span className="inline-block mb-[4px]">Phone Number</span> */}
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-[12px] rounded-md border border-foreground/20 text-foreground outline-none"
                  type="text"
                  placeholder="Enter Your Phone Number"
                />
              </label>

              <label htmlFor="" className="w-full">
                {/* <span className="inline-block mb-[4px]">Email</span> */}
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-[12px] rounded-md border border-foreground/20 text-foreground outline-none"
                  type="text"
                  placeholder="Enter Your Email"
                />
              </label>

              <label htmlFor="" className="w-full">
                {/* <span className="inline-block mb-[4px]">Country</span> */}
                <Select
                  isClearable={true}
                  options={options}
                  onChange={handleChange}
                  value={value}
                  styles={styles}
                  placeholder="Choose Your Country"
                />
              </label>

              <label htmlFor="" className="w-full">
                {/* <span className="inline-block mb-[4px]">Comments</span> */}
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-[12px] border border-foreground/20 rounded-md text-foreground outline-none resize-none"
                  placeholder="Add any additional comments"
                ></textarea>
              </label>

              <button
                disabled={loading}
                className="p-[12px] bg-[#ffd73f] text-foreground rounded-md disabled:opacity-65"
              >
                Apply Now
              </button>
            </form>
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
