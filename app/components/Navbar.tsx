"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import logo from "../assets/logo.png";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuItems = ["Products", "About", "Contact"];

  return (
    <nav className="bg-[#F3F3F3] md:py-4 md:px-6  relative z-50">
      <div className="p-3 md:p-1 mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Image
            src={logo} alt="IELTSFly Logo"
            className="md:w-[123px] md:h-[33px] sm:w-[81px] sm:h-[22px] object-contain" />
        </div>
        <ul className="hidden md:flex gap-24 font-semibold text-[20px]">
          {menuItems.map((item) => (
            <li key={item} className="cursor-pointer">
              <Link href={`/${item.toLowerCase()}`}>{item}</Link>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex gap-10">
          <button className="px-4 py-2 font-semibold text-[20px] bg-[#5268E6] text-white rounded-lg">
            Login
          </button>
          <button className="px-4 py-2 font-semibold text-[20px] bg-white text-[#5268E6] rounded-lg">
            Sign Up
          </button>
        </div>
        <div className="md:hidden">
          <button>
            <HiMenu className="w-6 h-6" />
          </button>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;