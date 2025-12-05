"use client";
import React from "react";
import Image from "next/image";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white ">
      <div className="w-full max-w-sm mx-auto px-4 sm:px-6">
        <div className="flex justify-end items-center py-3 space-x-3">
          <button className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition duration-200 active:scale-95">
            <Image
              src="/images/icons/search.png"
              alt="Search"
              width={20}
              height={20}
              className="w-5 h-5"
            />
          </button>

          <button className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition duration-200 active:scale-95">
            <Image
              src="/images/icons/bell.png"
              alt="Notifications"
              width={20}
              height={20}
              className="w-5 h-5"
            />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#1F4091] rounded-full shadow-md"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
