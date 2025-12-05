"use client";
import React from "react";
import Image from "next/image";

const FirstArticle = () => {
  return (
    <div className="max-w-[364px] mx-auto h-[680px] px-4">
      
      <h1 className=" font-medium text-[25px] w-[300px] leading-[150%] text-black">
        Complete Guide to Heart Health: Prevention and Care
      </h1>

    
      <div className="flex items-center mt-3">
        <span className="px-3 py-1 bg-[#6687db15]  text-[#1F4091] rounded-2xl  text-[17px] font-medium " >
          Cardiology
        </span>
        <span className="text-[#727272] text-[15px] font-medium ml-10">
          8 min read
        </span>
      </div>


      <div className="mt-4">
        <Image
          src="/images/article/first.png"
          alt="Heart Health"
          width={364}
          height={216}
          className="w-[364px] h-[216px] object-cover rounded-[25px]"
        />
      </div>

      
      <p className="mt-5 font-medium text-[17px] leading-[32px] text-[#333]">
        Cardiovascular health is one of the most important aspects of overall
        wellness. Your heart works tirelessly to pump blood throughout your
        body, delivering oxygen and nutrients to every cell. Taking care of
        your heart should be a top priority for maintaining a long, healthy
        life.
      </p>
    </div>
  );
};

export default FirstArticle;
