"use client";
import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function CollectionsPage() {
  const categories = [
    { name: "TEES / KAOS", count: "02", items: ["Essential Oversized", "Mono Archive"] },
    { name: "CROP-TOPS", count: "02", items: ["Signature Crop", "Core Boxy"] },
  ];

  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-300">
      <div className="pt-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-20">
          <h1 className="text-[12vw] font-black tracking-tighter leading-[0.8] mb-4 uppercase">THE ARCHIVE</h1>
          <p className="text-[10px] tracking-[0.5em] uppercase text-gray-400 dark:text-gray-500 font-bold">Curated Essentials — Vol. 01</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 pb-20">
          {categories.map((cat, idx) => (
            <div key={idx} className="border-t border-black dark:border-white pt-8">
              <div className="flex justify-between items-start mb-12">
                <h2 className="text-2xl font-black italic tracking-tighter uppercase">{cat.name}</h2>
                <span className="text-xs font-bold opacity-30 tracking-widest">[{cat.count}]</span>
              </div>

              <div className="space-y-2">
                {cat.items.map((item, i) => (
                  <div key={i} className="group flex justify-between items-center py-6 border-b border-gray-100 dark:border-zinc-800 cursor-pointer hover:pl-4 transition-all duration-500">
                    <span className="text-xl font-bold tracking-tighter uppercase group-hover:italic transition-all">{item}</span>
                    <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
