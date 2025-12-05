"use client";

import Link from "next/link";
import React from "react";
import { MdArrowForwardIos } from "react-icons/md";

const ChatNav = () => {
  return (
    <header className="sticky top-0 z-50 bg-white ">
      <div className="w-full max-w-sm mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center py-2">
          
          <h1 className="text-gray-800 font-semibold text-base sm:text-lg">
            AI Medical Assistant
          </h1>

         
          <Link href="/">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F8F9FB] flex items-center justify-center shadow active:scale-95 transition duration-200">
            <MdArrowForwardIos className="text-[#727272]" size={16} />
          </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default ChatNav;
