"use client";
import React from "react";

export default function ContactPage() {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen pt-32 pb-20 px-6 md:px-12 transition-colors duration-500 selection:bg-black dark:selection:bg-white selection:text-white dark:selection:text-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-20 italic uppercase">GET IN TOUCH.</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          <div className="space-y-16">
            <div className="space-y-4">
              <p className="text-[10px] font-black tracking-[0.5em] uppercase text-gray-400 dark:text-zinc-500">Customer Support</p>
              <p className="text-2xl font-bold tracking-tighter border-b border-black dark:border-white inline-block pb-1 cursor-pointer hover:italic transition-all">support@cronch.id</p>
            </div>

            <div className="space-y-4">
              <p className="text-[10px] font-black tracking-[0.5em] uppercase text-gray-400 dark:text-zinc-500">HQ / Warehouse</p>
              <p className="text-sm font-medium leading-relaxed max-w-xs text-gray-600 dark:text-gray-400 uppercase tracking-widest">Monochrome Studio 01, South Jakarta, Indonesia. 12345</p>
            </div>

            <div className="flex gap-8 text-[10px] font-black tracking-[0.3em] uppercase">
              <a href="#" className="hover:line-through decoration-2">
                Instagram
              </a>
              <a href="#" className="hover:line-through decoration-2">
                TikTok
              </a>
              <a href="#" className="hover:line-through decoration-2">
                WhatsApp
              </a>
            </div>
          </div>

          <form className="space-y-10">
            <div className="group">
              <input
                type="text"
                placeholder="YOUR NAME"
                className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 py-4 outline-none focus:border-black dark:focus:border-white transition-colors text-[10px] font-bold tracking-widest placeholder:text-gray-300 dark:placeholder:text-zinc-700"
              />
            </div>
            <div className="group">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 py-4 outline-none focus:border-black dark:focus:border-white transition-colors text-[10px] font-bold tracking-widest placeholder:text-gray-300 dark:placeholder:text-zinc-700"
              />
            </div>
            <div className="group">
              <textarea
                placeholder="MESSAGE"
                rows={4}
                className="w-full bg-transparent border-b border-gray-200 dark:border-zinc-800 py-4 outline-none focus:border-black dark:focus:border-white transition-colors text-[10px] font-bold tracking-widest resize-none placeholder:text-gray-300 dark:placeholder:text-zinc-700"
              ></textarea>
            </div>

            <button className="w-full bg-black dark:bg-white text-white dark:text-black py-5 text-[10px] font-black tracking-[0.5em] hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all uppercase active:scale-[0.98]">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
