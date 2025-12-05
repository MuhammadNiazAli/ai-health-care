"use client";
import React from "react";
import { FaHeartbeat } from "react-icons/fa";
import { BsLungs } from "react-icons/bs";
import { MdArrowForwardIos } from "react-icons/md";

const checks = [
  {
    icon: <FaHeartbeat />,
    iconBg: "#ECF7F6",
    iconColor: "#43B0A5",
    date: "July, 21, 2025",
    tag: "Resolved",
    tagColor: "#43B0A5",
    tagBg: "#ECF7F6",
    title: "Stomach Pain Analysis",
    severity: "High",
  },
  {
    icon: <BsLungs />,
    iconBg: "#E8ECF4",
    iconColor: "#1F4091",
    date: "July, 17, 2025",
    tag: "Archived",
    tagColor: "#1F4091",
    tagBg: "#E8ECF4",
    title: "Breathing Difficulty",
    severity: "High",
  },
];

const HomeChecking = () => {
  return (
    <section className="w-full max-w-sm mx-auto px-4 py-6 my-[-50px] mb-20">
    
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-5">
        Recent Checks
      </h2>

      
      <div className="flex flex-col gap-4">
        {checks.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-[20px] p-4 shadow-[0_4px_6px_rgba(232,236,244,0.3)] flex flex-col gap-3 w-full"
          >
            
            <div className="flex items-center justify-between">
            
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: item.iconBg }}
              >
                {React.cloneElement(item.icon, {
                  color: item.iconColor,
                  size: "22px",
                })}
              </div>

             
              <div className="flex-1 flex justify-center">
                <span className="text-gray-500 text-sm">{item.date}</span>
              </div>

              
              <div>
                <span
                  className="text-xs font-medium px-3 py-0.5 rounded-[25px]"
                  style={{
                    color: item.tagColor,
                    backgroundColor: item.tagBg,
                  }}
                >
                  {item.tag}
                </span>
              </div>
            </div>

            
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <h3 className="text-gray-800 font-semibold text-base">
                  {item.title}
                </h3>
                <span className="text-gray-500 text-sm">
                  Severity: {item.severity}
                </span>
              </div>

            
              <div className="w-8 h-8 rounded-full bg-[#F8F9FB] flex items-center justify-center shadow active:scale-95 transition">
                <MdArrowForwardIos className="text-[#727272]" size={16} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeChecking;
