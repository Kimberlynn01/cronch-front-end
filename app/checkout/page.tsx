"use client";
import React from "react";
import { useCart } from "@/context/CartContext";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { cart, totalPrice } = useCart();

  return (
    <div className="bg-white dark:bg-black min-h-screen text-black dark:text-white pt-32 px-6 md:px-12 pb-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <Link href="/" className="flex items-center gap-2 text-[10px] font-bold opacity-50 hover:opacity-100 transition-all uppercase tracking-widest">
            <ArrowLeft size={14} /> Back to Shop
          </Link>
          <h2 className="text-4xl font-black tracking-tighter italic uppercase">Shipping Details</h2>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="FIRST NAME" className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-4 outline-none text-[10px] font-bold" />
              <input type="text" placeholder="LAST NAME" className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-4 outline-none text-[10px] font-bold" />
            </div>
            <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-4 outline-none text-[10px] font-bold" />
            <input type="text" placeholder="SHIPPING ADDRESS" className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-4 outline-none text-[10px] font-bold" />

            <div className="pt-10">
              <h3 className="text-sm font-black mb-6 uppercase italic">Payment Method</h3>
              <div className="grid grid-cols-2 gap-4">
                <button type="button" className="border-2 border-black dark:border-white p-4 text-[10px] font-black tracking-widest uppercase">
                  E-Wallet / QRIS
                </button>
                <button type="button" className="border border-zinc-200 dark:border-zinc-800 p-4 text-[10px] font-black tracking-widest uppercase opacity-40">
                  Bank Transfer
                </button>
              </div>
            </div>

            <button className="w-full bg-black dark:bg-white text-white dark:text-black py-6 text-[11px] font-black tracking-[0.5em] uppercase mt-12">Pay Now — Rp {(totalPrice + 20000).toLocaleString()}</button>
          </form>
        </div>

        <div className="bg-zinc-50 dark:bg-zinc-900/50 p-8 md:p-12 h-fit">
          <h3 className="text-sm font-black mb-8 uppercase italic tracking-widest">Order Summary</h3>
          <div className="space-y-6 mb-12">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="relative">
                    <img src={item.img} className="w-16 h-20 object-cover grayscale" />
                    <span className="absolute -top-2 -right-2 bg-black dark:bg-white text-white dark:text-black text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-bold">{item.quantity}</span>
                  </div>
                  <p className="text-[10px] font-bold self-center uppercase">{item.name}</p>
                </div>
                <p className="text-xs font-bold italic">Rp {(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <div className="flex justify-between text-[10px] font-bold opacity-50 uppercase">
              <span>Subtotal</span>
              <span>Rp {totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[10px] font-bold opacity-50 uppercase">
              <span>Shipping</span>
              <span>Rp 0.000</span>
            </div>
            <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-800 pt-4 mt-4">
              <span className="text-sm font-black uppercase">Total</span>
              <span className="text-2xl font-black italic tracking-tighter">Rp {(totalPrice + 20000).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
