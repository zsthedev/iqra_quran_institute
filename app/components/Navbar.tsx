"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { courses } from "../data";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const dropdownRef = useRef(null);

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

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
    gsap.to(dropdownRef.current, {
      height: isDropdownOpen ? 0 : "auto",
      opacity: isDropdownOpen ? 0 : 1,
      duration: 0.4,
      ease: isDropdownOpen ? "power3.in" : "power3.out",
    });
  };

  return (
    <nav
      className="w-full bg-foreground text-background px-[25px] md:px-[50px] py-3 flex items-center justify-between fixed top-0 left-0 z-20"
      ref={navRef}
    >
      {/* Logo Section */}
      <div ref={logoRef}>
        <Link className="logo flex items-center gap-[8px]" href={"/"}>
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

      {/* Desktop Navigation */}
      <div className="links hidden md:flex gap-[16px] text-[14px] font-[400]">
        <Link href="#home-section">Home</Link>
        <Link href="#about-section">About</Link>

        {/* Courses Dropdown */}
        <div className="relative group">
          <button onClick={toggleDropdown} className="focus:outline-none">
            Courses ▾
          </button>
          <div
            ref={dropdownRef}
            className={`absolute left-0 mt-2 w-[180px] bg-background text-foreground shadow-lg rounded-md overflow-hidden transition-all ${
              isDropdownOpen ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          >
            {courses.map((c, index) => (
              <Link
                key={index}
                href={`/course/${c.id}`}
                className="block px-4 py-2 hover:bg-gray-200"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>

        <Link href="#packages-section">Packages</Link>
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
          <Link onClick={toggleMenu} href="#home-section">
            Home
          </Link>
          <Link onClick={toggleMenu} href="#about-section">
            About
          </Link>

          {/* Mobile Courses Dropdown */}
          <div>
            <button
              onClick={toggleDropdown}
              className="w-full text-left focus:outline-none"
            >
              Courses ▾
            </button>
            <div
              ref={dropdownRef}
              className={`mt-2 pl-4 transition-all ${
                isDropdownOpen ? "opacity-100 visible" : "opacity-0 invisible"
              }`}
            >
              {courses.map((c, index) => (
                <Link
                  key={index}
                  href={c.id}
                  className="block px-4 py-2 hover:bg-gray-200"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </div>

          <Link onClick={toggleMenu} href="#packages-section">
            Packages
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
