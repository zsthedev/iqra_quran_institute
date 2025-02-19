"use client";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

const Contact = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const templateParams = {
    from_email: email,
    message: `Name: ${name},
    Phone: ${phone}
    Message: ${message}
    `,
  };

  const router = useRouter();
  const pathname = usePathname(); // Get current route

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !name || !phone) {
      return toast.error("Please enter all fields");
    }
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
          toast.error(err.text);
          setLoading(false);
        }
      );
  };

  return (
    <section
      id="contact-section"
      className="w-full bg-foreground p-[25px] md:p-[50px] text-background"
    >
      <div className="heading mt-[16px] text-center flex flex-col gap-[8px] mb-[25px]">
        <h2 className="!text-background">Book Your Free Trial Now</h2>
        <p>
          We’re here to assist you at every step of your journey with the Holy
          Quran. Reach out <br /> to us with any inquiries, feedback, or
          assistance you may need.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-[16px]">
        <div className="flex justify-center items-center">
          <form
            onSubmit={sendEmail}
            className="w-full md:w-[70%] bg-transparent border border-background p-[16px] flex flex-col gap-[4px] rounded-lg"
          >
            <label>
              <span className="inline-block mb-[4px] text-sm">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Enter Your Name"
                className="w-full p-[12px] outline-none border-none rounded-md bg-green_overlay text-background placeholder:text-yellow-100"
              />
            </label>

            <label>
              <span className="inline-block mb-[4px] text-sm">
                Phone Number
              </span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="text"
                placeholder="Enter Your Phone Number"
                className="w-full p-[12px] outline-none border-none rounded-md bg-green_overlay text-background placeholder:text-yellow-100"
              />
            </label>

            <label>
              <span className="inline-block mb-[4px] text-sm">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Enter Your Email"
                className="w-full p-[12px] outline-none border-none rounded-md bg-green_overlay text-background placeholder:text-yellow-50"
              />
            </label>

            <label>
              <span className="inline-block mb-[4px] text-sm">Message</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter Your Message"
                className="w-full p-[12px] outline-none border-none rounded-md bg-green_overlay text-background placeholder:text-yellow-50 min-h-[120px]"
              ></textarea>
            </label>

            <button
              disabled={loading}
              className="!w-full primary_btn mt-[8px] disabled:opacity-70 !bg-[#ffd73f]"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Social Media Links */}
        {pathname === "/" && (
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl text-center">Our Social Network</h3>
            <ul className="mt-[16px] mx-auto flex gap-[16px]">
              <Link
                href={`tel:${+12136027030}`}
                target="_blank"
                className="flex gap-[8px] items-center"
              >
                <div className="icon w-[48px] h-[48px] rounded-full bg-background flex items-center justify-center">
                  <Image
                    src={"/phone.svg"}
                    width={24}
                    height={24}
                    alt="Phone"
                  />
                </div>
              </Link>

              <Link
                href={
                  "https://www.instagram.com/quraninstitute.io?igsh=ZmJ2aGcxaHlzdjE0"
                }
                target="_blank"
                className="flex gap-[8px] items-center"
              >
                <div className="icon w-[48px] h-[48px] rounded-full bg-background flex items-center justify-center">
                  <Image
                    src={"/instagram.svg"}
                    width={24}
                    height={24}
                    alt="Instagram"
                  />
                </div>
              </Link>

              <Link
                href={"https://www.facebook.com/quraninstitute.io"}
                target="_blank"
                className="flex gap-[8px] items-center"
              >
                <div className="icon w-[48px] h-[48px] rounded-full bg-background flex items-center justify-center">
                  <Image
                    src={"/facebook.svg"}
                    width={24}
                    height={24}
                    alt="Facebook"
                  />
                </div>
              </Link>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
