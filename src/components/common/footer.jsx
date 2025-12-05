"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Footer = () => {
  const pathname = usePathname();

  const links = [
    {
      href: "/",
      label: "Home",
      inactive: "/images/icons/homefillout.png",
      active: "/images/icons/homefillin.png",
    },
    {
      href: "/chatconform",
      label: "Chat",
      inactive: "/images/icons/massagefillout.png",
      active: "/images/icons/massagefillin.png",
    },
    {
      href: "/blog",
      label: "Blog",
      inactive: "/images/icons/blogfillout.png",
      active: "/images/icons/blogfillin.png",
    },
    {
      href: "/profile",
      label: "Profile",
      inactive: "/images/icons/profilefillout.png",
      active: "/images/icons/profilefillin.png",
    },
  ];

  return (
    <footer className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50">
      <div className="mx-auto w-full max-w-sm px-4 sm:px-6">
        <nav className="flex justify-around items-center py-2">
          {links.map(({ href, label, active, inactive }) => {
            const isActive = pathname === href;
            const iconSrc = isActive ? active : inactive;

            return (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-center text-xs sm:text-sm"
              >
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 ${
                    isActive ? "text-[#1F4091]" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <Image
                    src={iconSrc}
                    alt={label}
                    width={24}
                    height={24}
                    className="w-6 h-6"
                  />
                </div>
                <span
                  className={`mt-1 text-xs sm:text-sm ${
                    isActive ? "text-[#1F4091] font-medium" : "text-gray-500"
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
