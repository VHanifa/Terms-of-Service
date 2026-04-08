"use client";
import { useState } from "react";
import { sections } from "../data/data";
import Image from "next/image";
import emailIcon from "../assets/gmail.png";
import { PiCaretDown, PiCaretUp } from "react-icons/pi";

interface SectionContentProps {
  content: (string | string[])[];
  isContact?: boolean;
}

function SectionContent({ content, isContact }: SectionContentProps) {
  return (
    <div className="space-y-3">
      {content.map((block, i) =>
        Array.isArray(block) ? (
          <ul key={i} className="list-disc pl-6 space-y-1">
            {block.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        ) : isContact && i === 1 ? (
          <div key={i} className="flex items-center  md:gap-2 pt-3">
            <Image
              src={emailIcon}
              alt="Email Icon"
              width={60}
              height={60}
              className="object-contain translate-x-6"
            />
            <a
              href={`mailto:${block}`}
              className="px-6 py-2 bg-white rounded-[12px] font-semibold text-[18px]"
            >
              {block}
            </a>
          </div>
        ) : (
          <p key={i}>{block}</p>
        )
      )}
    </div>
  );
}

export default function TermsPage() {
  const [active, setActive] = useState<string | null>("use");
  const current = sections.find((s) => s.id === active);

  return (
    <div className="min-h-screen bg-indigo-50/50">
      <div className="bg-gradient-to-b from-[#CDD4FE] to-[#E9E9EB] pt-[55px] md:pt-[90px] px-4 pb-10">
        <h1 className="text-[32px] md:text-[64px] font-bold text-center">
          Terms of Service
        </h1>
        <p className="text-[18px] md:text-[40px] font-semibold text-center text-[#555555] max-w-[1136px] mx-auto">
          By using our platform, you agree to the following terms and conditions.
        </p>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 py-10 px-4">
          <nav className="hidden md:block md:w-96 shrink-0 space-y-2">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`w-full text-left px-4 py-3 rounded-[8px] text-[25px] font-medium
                  ${active === s.id
                    ? "bg-[#C5CDFD] border-l-4 border-[#5268E6]"
                    : "bg-[#DEE1F3]"
                  }`}
              >
                {s.title}
              </button>
            ))}
          </nav>
          <div className="w-full">
            <div className="hidden md:block text-[22px] font-semibold">
              {current && (
                <SectionContent
                  content={current.content}
                  isContact={current.id === "contact"}
                />
              )}
            </div>
            <div className="md:hidden space-y-2">
              {sections.map((s) => (
                <div key={s.id} className="rounded-[12px] overflow-hidden">
                  <button
                    onClick={() =>
                      setActive(active === s.id ? null : s.id)
                    }
                    className="w-full flex justify-between items-center px-4 py-3 bg-[#C5CDFD] text-[18px] font-medium"
                  >
                    {s.title}
                    <span className="text-[18px]">
                      {active === s.id ? <PiCaretUp /> : <PiCaretDown />}
                    </span>
                  </button>
                  {active === s.id && (
                    <div className="bg-[#DEE1F3] px-4 py-3 text-[16px]">
                      <SectionContent
                        content={s.content}
                        isContact={s.id === "contact"}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}