"use client";

import { useState } from "react";
import { arrayPorto } from "@/data/portofolio";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  const [filter, setFilter] = useState("all");

  // filter data sesuai kategori
  const filteredPorto =
    filter === "all"
      ? arrayPorto
      : arrayPorto.filter((item) => item.category === filter);

  return (
    <div className="px-10 py-16">
      {/* Judul Section */}
      <h1 className="text-3xl text-[#968c83] font-bold mb-6 text-center mt-30 text-shadow-lg ">OUR PRODUCT </h1>

      {/* Tombol Filter */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded ${filter === "all" ? "bg-[#968c83] text-white" : "bg-gray-200"
            }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("Cake")}
          className={`px-4 py-2 rounded ${filter === "Cake" ? "bg-[#968c83] text-white" : "bg-gray-200"
            }`}
        >
          Cake
        </button>
        <button
          onClick={() => setFilter("Bakery")}
          className={`px-4 py-2 rounded ${filter === "Bakery" ? "bg-[#968c83] text-white" : "bg-gray-200"
            }`}
        >
          Bakery
        </button>
        <button
          onClick={() => setFilter("Pudding art")}
          className={`px-4 py-2 rounded ${filter === "Pudding art" ? "bg-[#968c83] text-white" : "bg-gray-200"
            }`}
        >
          Pudding art
        </button>
      </div>
      {/* Grid Portofolio */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredPorto.map((item) => (
          <div key={item.id} className="p-4 border-1 border-[#968c83] rounded-lg shadow">
            <Image
              src={`/${item.image}`} // gambar harus ada di folder /public
              alt={item.name}
              width={500}
              height={300}
              className="w-110 h-50 object-cover rounded"
            />
            <Link href={`/portofolio/${item.id}`}>
              <h2 className="text-xl font-semibold mt-2 hover:underline">
                {item.name}
              </h2>
            </Link>
            
            <p className="text-sm text-gray-600">{item.description}</p>
            <span className="text-sm font-semibold text-[#968c83] ">{item.category}</span>

          </div>

        ))}
      </div>
    </div>
  );
}
