"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { courses } from "../data";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const dropdownRef = useRef(null);

  const pathname = usePathname();
  const router = useRouter();

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(logoRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
    })
      .from(linksRef.current, {
        y: -20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: "power3.out",
      })
      .from(buttonRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
    gsap.to(menuRef.current, {
      height: isMenuOpen ? 0 : "auto",
      opacity: isMenuOpen ? 0 : 1,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
    gsap.to(dropdownRef.current, {
      height: isDropdownOpen ? 0 : "auto",
      opacity: isDropdownOpen ? 0 : 1,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleNavClick = (section) => {
    const target = pathname === "/" ? `#${section}-section` : `/#${section}-section`;
    router.push(target);
    setIsMenuOpen(false); // Close menu on mobile
  };

  const handleCourseClick = (id) => {
    router.push(`/courses/${id}`);
    setIsDropdownOpen(false); // Close dropdown when a course is selected
  };

  return (
    <nav className="w-full bg-foreground text-background px-6 md:px-12 py-4 flex items-center justify-between fixed top-0 left-0 z-20 shadow-md">
      <div ref={logoRef} className="hover:scale-105 transition-transform">
        <Link href="/" className="flex items-center gap-3">
          <Image
            alt="Logo"
            src="/logo.svg"
            width={50}
            height={50}
            className="w-12 h-12 md:w-16 md:h-16"
          />
          <p className="text-xl md:text-2xl font-melodrama font-semibold">
            Iqra Quran Institute
          </p>
        </Link>
      </div>

      <div className="hidden md:flex gap-8 text-sm font-medium">
        {["Home", "About", "Packages"].map((name, index) => (
          <button
            key={index}
            onClick={() => handleNavClick(name.toLowerCase())}
            className="hover:text-gray-400 transition-colors duration-300 focus:outline-none"
          >
            {name}
          </button>
        ))}
        <div className="relative">
          <button
            onClick={toggleDropdown}
            className="hover:text-gray-400 transition-colors duration-300 focus:outline-none"
          >
            Courses ▾
          </button>
          {isDropdownOpen && (
            <div
              ref={dropdownRef}
              className="absolute left-0 mt-2 w-48 bg-background text-foreground shadow-lg rounded-lg overflow-hidden"
            >
              {courses.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleCourseClick(c.id)}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-200 transition-colors duration-300"
                >
                  {c.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <Link
        ref={buttonRef}
        href="/register"
        className="hidden md:inline-block px-5 py-2 bg-[#ffd73f] text-foreground rounded-lg hover:bg-[#ffd73f] transition-colors duration-300"
      >
        Free Trial
      </Link>

      <button
        onClick={toggleMenu}
        className="md:hidden text-2xl focus:outline-none"
      >
        ☰
      </button>

      <div
        ref={menuRef}
        className={`absolute top-full left-0 w-full bg-foreground md:hidden p-5 z-10 transition-all ${
          isMenuOpen ? "block" : "hidden"
        }`}
      >
        <div className="flex flex-col gap-4 text-sm font-medium">
          {["Home", "About", "Packages"].map((name, index) => (
            <button
              key={index}
              onClick={() => handleNavClick(name.toLowerCase())}
              className="hover:text-gray-400 transition-colors duration-300 text-left"
            >
              {name}
            </button>
          ))}
          <div>
            <button
              onClick={toggleDropdown}
              className="w-full text-left focus:outline-none hover:text-gray-400 transition-colors duration-300"
            >
              Courses ▾
            </button>
            {isDropdownOpen && (
              <div ref={dropdownRef} className="mt-2 pl-4">
                {courses.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleCourseClick(c.id)}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-200 transition-colors duration-300"
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
