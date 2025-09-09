"use client";

import { useState } from "react";
import { blogPosts } from "@/data/blog";
import Link from "next/link";

export default function BlogPage() {
  const [filter, setFilter] = useState("all");

  // Filter data sesuai kategori
  const filteredBlog =
    filter === "all"
      ? blogPosts
      : blogPosts.filter((item) => item.category === filter);

  return (
    <main className="container mx-auto">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 h-screen">
        <h1 className="text-3xl text-center font-bold mb-8 text-[#968c83] mt-15">
          TESTIMONI PELANGAN
        </h1>

        {/* Tombol Filter */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded ${
              filter === "all" ? "bg-[#968c83] text-white" : "bg-gray-200"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("Cake")}
            className={`px-4 py-2 rounded ${
              filter === "Cake" ? "bg-[#968c83] text-white" : "bg-gray-200"
            }`}
          >
            Cake
          </button>
          <button
            onClick={() => setFilter("Bakery")}
            className={`px-4 py-2 rounded ${
              filter === "Bakery" ? "bg-[#968c83] text-white" : "bg-gray-200"
            }`}
          >
            Bakery
          </button>
          <button
            onClick={() => setFilter("Pudding art")}
            className={`px-4 py-2 rounded ${
              filter === "Pudding art"
                ? "bg-[#968c83] text-white"
                : "bg-gray-200"
            }`}
          >
            Pudding art
          </button>
        </div>

        {/* List Blog */}
        <div className="grid gap-6">
          {filteredBlog.map((post) => (
            <div
              key={post.id}
              className="border border-gray-200 p-4 rounded-lg shadow-sm"
            >
              <Link href={`/blog/${post.slug}`}>
                <h2 className="text-xl text-[#968c83] font-semibold mb-2 hover:underline">
                  {post.title}
                </h2>
              </Link>
              <p className="text-[#968c83] text-sm font-semibold mb-2">
                {post.date}
              </p>
              <p>{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
