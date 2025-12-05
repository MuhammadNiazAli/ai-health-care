"use client";
import React from "react";
import { FaUserDoctor } from "react-icons/fa6";
import { MdArrowForwardIos } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";

const HomeHero = () => {
  return (
    <section className="w-full max-w-sm mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:py-10 bg-[#F8F9FB] space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-[#1F4091] flex items-center justify-center text-white shrink-0">
          <FaUserDoctor className="w-6 h-6" />
        </div>
        <p className="text-gray-800 leading-tight">
          <span className="block text-xl sm:text-2xl font-bold text-black">
            Hello, Sameer
          </span>
          <span className="text-gray-600 text-xs sm:text-sm font-medium">
            How are you feeling today?
          </span>
        </p>
      </div>

      <div className="rounded-2xl p-5 sm:p-6 text-white bg-gradient-to-br from-[#1F4091] to-[#33519B] shadow-md">
        <h2 className="text-lg sm:text-xl font-semibold">AI Symptom Checker</h2>
        <p className="text-sm sm:text-base mt-1 opacity-90">
          Quick insights into your health
        </p>
        <Link href="/chatconform">
          <button className="mt-4 bg-white text-[#1F4091] px-4 py-2 sm:px-7 sm:py-2.5 rounded-lg text-sm sm:text-base font-medium shadow active:scale-95 transition">
            Start Check
          </button>
        </Link>
      </div>

      <div>
        <h3 className="text-gray-800 font-Poppins mb-3 text-base sm:text-lg font-semibold">
          Resume your progress
        </h3>

        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_4px_6px_rgba(232,236,244,0.3)] min-h-[130px] flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#E8ECF4] flex items-center justify-center text-[#1F4091] shrink-0">
              <Image
                src="/images/icons/heart.png"
                alt="Heart Icon"
                width={24}
                height={24}
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
            </div>
            <div>
              <p className="text-gray-800 font-medium text-sm sm:text-base">
                Blood Pressure Analysis
              </p>
              <p className="text-xs sm:text-sm text-gray-500">
                3 questions remaining
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 sm:h-2.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1F4091] rounded-full"
                style={{ width: "50%" }}
              ></div>
            </div>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F8F9FB] flex items-center justify-center shadow active:scale-95 transition">
              <MdArrowForwardIos className="text-[#727272]" size={16} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
