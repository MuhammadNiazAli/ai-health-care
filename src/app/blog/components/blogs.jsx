"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const articlesData = [
  {
    id: 1,
    category: "Cardiology",
    image: "/images/slide/carosal1.jpg",
    readTime: "8 min read",
    title: "Complete Guide to Heart Health",
    description:
      "Learn essential strategies for maintaining cardiovascular health, including diet...",
    tagBg: "#E8ECF4",
    tagColor: "#1F4091",
    link: "/article",
  },
  {
    id: 2,
    category: "Nutrition",
    image: "/images/slide/carosal2.jpg",
    readTime: "3 min read",
    title: "Ultimate Hydration Guide for Better Health",
    description:
      "Discover evidence-based techniques for staying hydrated and improving your overall health...",
    tagBg: "#ECF7F6",
    tagColor: "#43B0A5",
    link: "/article/2",
  },
  {
    id: 3,
    category: "Mental Health",
    image: "/images/slide/carosal3.jpg",
    readTime: "6 min read",
    title: "Natural Remedies for Better Sleep Quality",
    description:
      "Discover evidence-based techniques for managing stress and anxiety to improve sleep...",
    tagBg: "#ECF7F6",
    tagColor: "#43B0A5",
    link: "/article/3",
  },
  {
    id: 4,
    category: "Recovery",
    image: "/images/slide/carosal4.png",
    readTime: "6 min read",
    title: "Overcoming Insomnia Naturally",
    description:
      "Natural remedies for better sleep quality and recovery strategies for a healthier life.",
    tagBg: "#E8ECF4",
    tagColor: "#1F4091",
    link: "/article/4",
  },
  {
    id: 5,
    category: "Nutrition",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    readTime: "5 min read",
    title: "Balanced Diet Tips for Energy",
    description:
      "Learn how to structure your meals to maximize energy and nutritional intake...",
    tagBg: "#ECF7F6",
    tagColor: "#43B0A5",
    link: "/article/5",
  },
  {
    id: 6,
    category: "Cardiology",
    image:
      "https://images.unsplash.com/photo-1467453678174-768ec283a940?q=80&w=2044&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    readTime: "7 min read",
    title: "Preventing Heart Disease Naturally",
    description:
      "Explore lifestyle changes and habits that reduce the risk of cardiovascular issues...",
    tagBg: "#E8ECF4",
    tagColor: "#1F4091",
    link: "/article/6",
  },
];

const categories = ["All", "Cardiology", "Nutrition", "Mental Health", "Recovery"];

const Blogs = () => {
  const [filter, setFilter] = useState("All");

  const filteredArticles =
    filter === "All"
      ? articlesData
      : articlesData.filter((item) => item.category === filter);

  return (
    <section className="w-full max-w-sm mx-auto p-4 sm:p-6 space-y-6 mb-20">

      <div>
        <h1 className="text-2xl font-bold text-[#1F4091]">Health Articles</h1>
        <p className="text-gray-600 mt-1 text-sm">Discover expert health insights</p>
      </div>

    
      <div className="flex gap-3 overflow-x-auto hide-scrollbar py-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full border transition-all duration-300 text-sm flex-shrink-0 ${
              filter === cat
                ? "bg-[#1F4091] text-white border-[#1F4091]"
                : "bg-white text-gray-700 border-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>


      <div className="flex flex-col gap-6">
        {filteredArticles.map((article) => (
          <Link
            key={article.id}
            href={article.link}
            className="w-full bg-white rounded-[25px] overflow-hidden shadow-[0_4px_6px_rgba(232,236,244,0.3)] flex flex-col hover:shadow-md transition-shadow"
          >
            <div className="relative w-full h-48">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-4 flex flex-col gap-2 flex-1">
              <div className="flex justify-between items-center">
                <span
                  className="px-3 py-1 text-sm font-medium rounded-[30px]"
                  style={{
                    backgroundColor: article.tagBg,
                    color: article.tagColor,
                  }}
                >
                  {article.category}
                </span>
                <p className="text-gray-400 text-xs whitespace-nowrap">
                  {article.readTime}
                </p>
              </div>

              <h2 className="text-lg font-semibold text-gray-800">
                {article.title}
              </h2>
              <p className="text-gray-600 text-sm flex-1">{article.description}</p>
            </div>
          </Link>
        ))}
      </div>


      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Blogs;
