"use client";

import React from "react";
import { FaUserDoctor } from "react-icons/fa6";
import Link from "next/link";

const ConformMobile = () => {
  return (
    <section className="w-full max-w-sm mx-auto h-screen px-4 py-30 sm:px-6 sm:py-8 bg-[#F8F9FB] flex flex-col items-center justify-between overflow-hidden fixed inset-0">
      <div className="text-center space-y-2 mt-6">
        <h1 className="text-3xl sm:text-4xl font-medium text-gray-800 mb-8">
          How are you feeling today?
        </h1>
        <p className="text-gray-600 text-base sm:text-lg">
          Let’s do a quick symptom check.
        </p>
      </div>

      <div className="flex justify-center items-center mb-20">
        <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full flex items-center justify-center">
          <FaUserDoctor className="text-[#1F4091] text-8xl sm:text-[9rem]" />
        </div>
      </div>

      <div className="w-full mb-8">
        <Link href="/chat">
          <button className="w-full text-white font-low rounded-2xl px-6 py-4 bg-gradient-to-br from-[#1F4091] to-[#33519B] shadow-md hover:opacity-90 transition">
            Start Symptom Check
          </button>
        </Link>
      </div>
    </section>
  );
};

export default ConformMobile;
