'use client'
import React from "react";
import ArticleNav from "../../components/ArticleComponents/ArticleNav";
import FirstArticle from "../../components/ArticleComponents/FirstArticle";


export default function Page() {
  return (
    <main className="w-full min-h-screen mx-auto max-w-2xl">

      <section>
      <ArticleNav/>
      </section>


      <section className="mt-6 mb-10">
        <FirstArticle/>
      </section>
    </main>
  );
}
