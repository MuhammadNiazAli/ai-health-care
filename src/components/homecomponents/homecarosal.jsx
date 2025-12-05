"use client";
import React from "react";
import Image from "next/image";

const articles = [
  {
    img: "/images/slide/carosal1.jpg",
    read: "8 min read",
    title: "Complete Guide to Heart Health Prevention",
  },
  {
    img: "/images/slide/carosal2.jpg",
    read: "6 min read",
    title: "Natural Remedies for Better Sleep Quality",
  },
  {
    img: "/images/slide/carosal3.jpg",
    read: "3 min read",
    title: "Ultimate Hydration Guide for Better Health",
  },
];

const HomeCarosal = () => {
  return (
    <section className="w-full max-w-sm mx-auto px-4 py-6 sm:px-6 sm:py-8 bg-[#F8F9FB] my-[-45px] mb-0">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-5">
        Featured Articles
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory hide-scrollbar">
        {articles.map((item, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 snap-center w-[260px] sm:w-[280px] bg-white rounded-[20px] overflow-hidden"
            style={{boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}
          >
            <div className="relative w-full h-[140px] sm:h-[150px]">
              <Image src={item.img} alt={item.title} fill className="object-cover" />
            </div>

            <div className="p-3 flex flex-col gap-1.5">
              <h3 className="text-gray-800 font-semibold text-sm sm:text-base leading-snug">
                {item.title}
              </h3>
              <span className="text-gray-400 text-xs">{item.read}</span>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        /* Hide scrollbar for all browsers */
        .hide-scrollbar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
        }
      `}</style>
    </section>
  );
};

export default HomeCarosal;
