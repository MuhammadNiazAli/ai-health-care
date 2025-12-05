"use client";

import React from "react";

import HomeHero from "../components/homecomponents/homehero";
import HomeCarosal from "../components/homecomponents/homecarosal";
import HomeChecking from "../components/homecomponents/homechecking";

export default function Page() {
  return (
    <main className="w-full min-h-screen mx-auto max-w-2xl">
      <section>
        <HomeHero />
      </section>

      <section className="mt-6">
        <HomeCarosal />
      </section>

      <section className="mt-6 mb-10">
        <HomeChecking />
      </section>
    </main>
  );
}
