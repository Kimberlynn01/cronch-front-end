"use client";
import React from "react";
import { ArrowRight, ArrowUpRight, Instagram, Twitter } from "lucide-react";
import { useCart } from "@/context/CartContext";

const LandingPage = () => {
  const { addToCart } = useCart();
  const products = [
    {
      id: 1,
      name: "SIGNATURE CROP-TOP",
      price: 159000,
      type: "KAOS",
      img: "images/IMG_0075.JPG",
    },
    {
      id: 2,
      name: "ESSENTIAL OVERSIZED TEE",
      price: 139000,
      type: "CROP-TOP",
      img: "images/IMG_1436.JPG",
    },
    {
      id: 3,
      name: "MONO ARCHIVE TEE",
      price: 159000,
      type: "KAOS",
      img: "images/IMG_1465.JPG",
    },
    {
      id: 4,
      name: "CORE BOXY CROP",
      price: 139000,
      type: "CROP-TOP",
      img: "images/IMG_1489.JPG",
    },
  ];

  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen font-sans selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-300">
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-50 transition-transform duration-700 hover:scale-105">
          <img src="images/IMG_1477-2.JPG" className="w-full h-full object-cover grayscale" alt="Hero CRONCH.ID" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-[10px] tracking-[0.8em] uppercase mb-4 animate-pulse font-bold">Available Now / Vol. 01</p>
          <h2 className="text-6xl md:text-[10rem] font-black leading-none tracking-tighter mb-8 italic uppercase">CRONCH.ID</h2>
          <button className="group flex items-center gap-4 mx-auto bg-white text-black px-10 py-5 font-bold text-xs tracking-widest hover:bg-zinc-200 transition-all duration-500">
            SHOP THE DROP <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>

      <div className="bg-black text-white py-4 overflow-hidden whitespace-nowrap border-y border-white/10">
        <div className="inline-block animate-marquee uppercase">
          <span className="mx-8 text-[10px] font-bold tracking-[0.4em]">NEW ARRIVALS — WORLDWIDE SHIPPING — CRONCH.ID — MINIMALIST ARCHIVE — MADE IN INDONESIA — </span>
          <span className="mx-8 text-[10px] font-bold tracking-[0.4em]">NEW ARRIVALS — WORLDWIDE SHIPPING — CRONCH.ID — MINIMALIST ARCHIVE — MADE IN INDONESIA — </span>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-6">
          <div className="max-w-md">
            <h3 className="text-4xl font-black tracking-tighter uppercase mb-4">VOL. 01 DROPS</h3>
            <p className="text-gray-500 dark:text-zinc-500 text-[11px] tracking-[0.1em] uppercase leading-relaxed font-medium">
              Sebuah eksplorasi siluet minimalis dengan palet monokromatik. <br className="hidden md:block" />
              Terdiri dari 2 Kaos Oversized dan 2 Crop-Top Boxy.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold tracking-widest opacity-30">SCROLL</span>
            <p className="text-[10px] font-bold tracking-widest text-black dark:text-white border-b-2 border-black dark:border-white pb-1">4 ITEMS TOTAL</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-zinc-100 dark:bg-zinc-900 overflow-hidden mb-6">
                <img src={product.img} alt={product.name} className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 ease-out group-hover:scale-105" />

                <div className="absolute top-6 left-6">
                  <span className="bg-white dark:bg-black text-black dark:text-white px-4 py-2 text-[9px] font-black tracking-widest uppercase shadow-sm">{product.type}</span>
                </div>

                <div className="absolute inset-0 bg-black/20 dark:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div
                    onClick={() => addToCart(product)}
                    className="bg-white dark:bg-black text-black dark:text-white px-8 py-4 text-[10px] font-black tracking-widest transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 flex items-center gap-2 uppercase"
                  >
                    ADD TO CART <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-start px-2">
                <div className="space-y-1">
                  <h4 className="font-black text-xl tracking-tighter uppercase group-hover:underline decoration-1 underline-offset-4 transition-all">{product.name}</h4>
                  <p className="text-gray-500 dark:text-zinc-500 font-bold text-sm tracking-tight">{product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-white dark:bg-black border-t border-zinc-100 dark:border-zinc-900 px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h1 className="text-3xl font-black italic tracking-tighter mb-6 uppercase">CRONCH.ID</h1>
            <p className="text-gray-500 dark:text-zinc-500 text-[11px] tracking-widest leading-loose max-w-sm uppercase font-medium">
              Mendefinisikan ulang gaya monokrom. Sederhana, berkualitas tinggi, dan dirancang untuk bertahan lama di lemari pakaian Anda.
            </p>
          </div>

          <div className="flex flex-col space-y-4">
            <p className="text-[10px] font-black tracking-[0.3em] uppercase opacity-30">Socials</p>
            <a href="https://instagram.com/cronch.id" className="text-xs font-bold hover:opacity-50 flex items-center gap-2 transition-all">
              <Instagram size={14} /> INSTAGRAM
            </a>
            <a href="https://x.com/cronch.id" className="text-xs font-bold hover:opacity-50 flex items-center gap-2 transition-all">
              <Twitter size={14} /> TWITTER
            </a>
          </div>

          <div className="flex flex-col space-y-4">
            <p className="text-[10px] font-black tracking-[0.3em] uppercase opacity-30">Support</p>
            <a href="#" className="text-xs font-bold hover:line-through transition-all uppercase tracking-tight">
              SHIPPING & RETURNS
            </a>
            <a href="#" className="text-xs font-bold hover:line-through transition-all uppercase tracking-tight">
              TERMS OF SERVICE
            </a>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-100 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[9px] text-zinc-400 tracking-[0.4em] uppercase font-bold italic">© 2026 CRONCH.ID — THE NEW ERA OF MONO</p>

          <div className="flex gap-2">
            <div className="px-3 py-1 border border-zinc-200 dark:border-zinc-800 rounded-sm text-[8px] font-bold tracking-widest uppercase">M/C</div>
            <div className="px-3 py-1 border border-zinc-200 dark:border-zinc-800 rounded-sm text-[8px] font-bold tracking-widest uppercase">E-Wallet</div>
            <div className="px-3 py-1 border border-zinc-200 dark:border-zinc-800 rounded-sm text-[8px] font-bold tracking-widest uppercase">PayPal</div>
          </div>
        </div>
      </footer>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes marquee { 
          0% { transform: translateX(0); } 
          100% { transform: translateX(-50%); } 
        } 
        .animate-marquee { 
          display: inline-block; 
          animation: marquee 30s linear infinite; 
        }
      `,
        }}
      />
    </div>
  );
};

export default LandingPage;
