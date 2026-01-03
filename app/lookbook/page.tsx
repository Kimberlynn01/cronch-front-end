"use client";
import React from "react";
import Link from "next/link";

export default function LookbookPage() {
  const shots = [
    {
      url: "images/IMG_1489.JPG",
      caption: "SHADOW PLAY / 001",
      span: "md:col-span-7",
      aspect: "aspect-[4/5] md:h-[90vh]",
    },
    {
      url: "images/IMG_1465.JPG",
      caption: "CORE SILHOUETTE / 002",
      span: "md:col-span-5",
      aspect: "aspect-[3/4]",
    },
    {
      url: "images/IMG_0075.JPG",
      caption: "URBAN MOVEMENT / 003",
      span: "md:col-span-5 md:-mt-20",
      aspect: "aspect-square",
    },
    {
      url: "images/IMG_1436.JPG",
      caption: "ARCHIVE TEXTURE / 004",
      span: "md:col-span-7",
      aspect: "aspect-[16/9]",
    },
  ];

  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen selection:bg-black dark:selection:bg-white selection:text-white dark:selection:text-black pb-32 transition-colors duration-500">
      <div className="pt-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-black/10 dark:border-white/10 pb-12">
          <div className="overflow-hidden">
            <h2 className="text-7xl md:text-9xl font-black italic tracking-tighter leading-none animate-in slide-in-from-bottom duration-1000 uppercase">
              VOL.01
              <br />
              SESSIONS
            </h2>
          </div>
          <p className="max-w-xs text-[10px] tracking-[0.3em] leading-relaxed uppercase opacity-60 dark:opacity-50 mt-8 md:mt-0 font-medium">
            Sebuah studi tentang bayangan, gerakan, dan siluet monokromatik. Diambil di jalanan mentah Jakarta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-8 items-start">
          {shots.map((shot, index) => (
            <div key={index} className={`${shot.span} group relative`}>
              <div className={`${shot.aspect} overflow-hidden bg-gray-100 dark:bg-zinc-900 border border-black/5 dark:border-white/5 relative`}>
                <img src={shot.url} className="w-full h-full object-cover transition-all duration-[1500ms] ease-out grayscale group-hover:grayscale-0 group-hover:scale-110" alt={`Look ${index + 1}`} />

                <div className="absolute inset-0 bg-black/40 dark:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <p className="text-[10px] text-white tracking-[0.5em] font-bold border-b border-white pb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">VIEW ARCHIVE</p>
                </div>
              </div>

              <div className="mt-4 flex justify-between items-center px-1">
                <span className="text-[9px] tracking-[0.4em] font-black opacity-50 dark:opacity-40 uppercase">{shot.caption}</span>
                <span className="text-[9px] opacity-30 dark:opacity-20 font-mono italic font-bold">2026© CRONCH.ID</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 text-center border-t border-black/10 dark:border-white/10 pt-20">
          <p className="text-[10px] tracking-[1em] uppercase mb-8 opacity-40">End of Session 01</p>
          <Link href="/">
            <button className="text-3xl md:text-5xl font-black italic hover:tracking-[0.1em] transition-all duration-700 underline underline-offset-[12px] uppercase active:opacity-50">BACK TO SHOP</button>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .animate-in {
          animation: slideUp 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
