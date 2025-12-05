"use client";

import React from "react";
import Image from "next/image";

const Profile = () => {
  const settings = [
    { icon: "/images/profile/setting.png", label: "Account Settings" },
    { icon: "/images/profile/love.png", label: "Health Preferences" },
    { icon: "/images/profile/bell.png", label: "Notifications Settings" },
    { icon: "/images/profile/docs.png", label: "Privacy & Security" },
    { icon: "/images/profile/question.png", label: "Medical History" },
    { icon: "/images/profile/docs.png", label: "Terms & Conditions" },
  ];

  return (
    <section className="w-full max-w-sm mx-auto px-4 py-6 sm:p-6 space-y-8">
      <div className="flex flex-col items-center gap-3">
        <div className="w-24 h-24 relative">
          <Image
            src="/images/icons/profile.png"
            alt="Profile"
            fill
            className="rounded-full object-cover"
          />
        </div>
        <h1 className="text-2xl font-poppins font-medium text-black">
          M Sameer
        </h1>
        <p className="text-gray-600 text-sm">sameer123@gmail.com</p>
        <p className="text-gray-600 text-sm">+1 123 456 789</p>
      </div>

      <div className="w-full">
        <button className="w-full text-black py-2 text-sm font-medium  active:scale-95 transition">
          Edit Profile
        </button>
      </div>

      <div className="flex flex-col gap-4 mb-20">
        {settings.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 relative">
                <Image
                  src={item.icon}
                  alt={item.label}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-gray-800 font-medium whitespace-nowrap">
                {item.label}
              </span>
            </div>
            <div className="w-5 h-5 relative">
              <Image
                src="/images/profile/anglearrow.png"
                alt="Arrow"
                fill
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Profile;
