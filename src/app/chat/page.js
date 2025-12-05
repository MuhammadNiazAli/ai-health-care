"use client";

import React from "react";
import ChatAi from "../../components/Chat/ChatAi";
import ChatNav from "../../components/Chat/ChatNav";

export default function Page() {
  return (
    <main className="w-full min-h-screen mx-auto max-w-2xl">
      {/* Chat Navbar */}
      <section>
        <ChatNav />
      </section>

      {/* Chat AI */}
      <section className="mt-6 mb-10">
        <ChatAi />
      </section>
    </main>
  );
}
