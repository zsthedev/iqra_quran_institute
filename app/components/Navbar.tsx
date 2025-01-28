"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]); // Fixed reference storage
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(logoRef.current, {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    })
      .from(linksRef.current, {
        y: -30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      })
      .from(buttonRef.current, {
        y: -30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      })
      .from("#hero-header, #hero-paragraph, .actions, .video-container", {
        y: 50,
        opacity: 0,
        delay: 0.1,
        stagger: 0.1,
      });
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
    gsap.to(menuRef.current, {
      height: isMenuOpen ? 0 : "auto",
      duration: 0.5,
      ease: isMenuOpen ? "power3.in" : "power3.out",
    });
  };

  return (
    <nav
      className="w-full bg-foreground text-background px-[25px] md:px-[50px] py-3 flex items-center justify-between fixed top-0 left-0 z-20"
      ref={navRef}
    >
      {/* Logo Section */}
      <div ref={logoRef}>
        <Link
          className="logo flex items-center gap-[8px]"
          href={"#home-section"}
        >
          <Image
            alt="Logo"
            src="/logo.svg"
            width={60}
            height={60}
            className="w-[48px] h-[48px] md:w-[64px] md:h-[64px]"
          />

          <p className="text-xl md:text-2xl font-melodrama font-[500]">
            Iqra Quran Institute
          </p>
        </Link>
      </div>

      {/* Desktop Links */}
      <div className="links hidden md:flex gap-[16px] text-[14px] font-[400]">
        {[
          { lable: "Home", value: "#home-section" },
          { lable: "About", value: "#about-section" },
          { lable: "Courses", value: "#courses-section" },
          { lable: "Packages", value: "#packages-section" },
        ].map((l, index) => (
          <Link href={l.value} key={index}>
            {l.lable}
          </Link>
        ))}
      </div>

      {/* Free Trial Button */}
      <Link
        className="primary_btn !hidden md:!visible"
        href="#contact-section"
        ref={buttonRef}
      >
        Free Trial
      </Link>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center">
        <button onClick={toggleMenu} className="text-2xl focus:outline-none">
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className="absolute top-[100%] left-0 w-full bg-foreground overflow-hidden md:hidden p-[10px] z-10"
        style={{ height: isMenuOpen ? "auto" : 0 }}
        ref={menuRef}
      >
        <div className="flex flex-col gap-4 text-[14px] font-[400] px-5 py-4">
          {[
            { lable: "Home", value: "#home-section" },
            { lable: "About", value: "#about-section" },
            { lable: "Courses", value: "#courses-section" },
            { lable: "Packages", value: "#packages-section" },
          ].map((l, index) => (
            <Link
              onClick={() => setIsMenuOpen((prev) => !prev)}
              href={l.value}
              key={index}
            >
              {l.lable}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
