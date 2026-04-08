"use client";

import Image from "next/image";
import logo1 from "../assets/Group 162550.png";
import { LuLinkedin } from "react-icons/lu";
import { IoLogoInstagram } from "react-icons/io5";
import { SlSocialFacebook } from "react-icons/sl";
import { FiTwitter } from "react-icons/fi";

const Footer = () => {
  const footerLinks = [
    { title: "Product", items: ["Mock Exams", "Practice Tests", "Courses"] },
    { title: "Company", items: ["About", "Contact"] },
    { title: "Legal", items: ["Privacy Policy", "Terms"] },
  ];

  const socialLinks = [LuLinkedin, IoLogoInstagram, SlSocialFacebook, FiTwitter];

  const infoLinks = [
    "Şərtlər və qaydalar",
    "Məxfilik siyasəti",
    "Kukilər",
    "Təhlükəsizlik",
  ];

  return (
    <footer className="bg-gradient-to-b from-[#EBEBEB] to-[#CAD2FF] pt-12 md:pt-[90px] overflow-hidden">
      <div className="max-w-[1280px] mx-auto w-full px-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-10 md:gap-24">
        <div className="flex flex-row sm:flex-row gap-6 md:gap-40 w-full md:w-auto flex-wrap">
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="font-bold text-[18px] md:text-[32px] mb-2">{column.title}</h3>
              <ul className="space-y-1 text-gray-700">
                {column.items.map((item) => (
                  <li
                    key={item}
                    className="text-[16px] md:text-[24px] font-medium cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="min-w-[80px] md:min-w-[200px] flex justify-center md:justify-end">
          <Image
            src={logo1}
            alt="Atom Graphic"
            width={200}
            height={200}
            className="object-contain w-[80px] md:w-[200px] h-auto"
          />
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto w-full px-4 flex flex-col md:flex-row justify-center md:justify-between items-center mt-16 gap-6">
        <div className="flex gap-6 text-gray-700 flex-wrap justify-center">
          {socialLinks.map((Icon, index) => (
            <span
              key={index}
              className="cursor-pointer"
            >
              <Icon size={24} />
            </span>
          ))}
        </div>
        <div className="flex flex-wrap justify-center md:gap-6 mt-4 md:mt-0 md:text-[16px] text-[12px] gap-3  font-medium">
          {infoLinks.map((item) => (
            <span
              key={item}
              className="cursor-pointer"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className=" w-full mt-12 mb-9 px-4 text-center font-medium text-[20px] md:text-[24px]">
        © IELTS Master — Smart Preparation for Real Results
      </div>
    </footer>
  );
};

export default Footer;