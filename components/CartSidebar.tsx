"use client";
import React from "react";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartSidebar = ({ isOpen, onClose }: CartSidebarProps) => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className={`fixed inset-0 z-[100] transition-all duration-500 ${isOpen ? "visible" : "invisible"}`}>
      <div className={`absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`} onClick={onClose} />

      <div className={`absolute right-0 top-0 h-full w-full md:w-[480px] bg-white dark:bg-zinc-950 text-black dark:text-white shadow-2xl transition-transform duration-500 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-8 border-b border-gray-100 dark:border-zinc-800">
            <h2 className="text-2xl font-black tracking-tighter uppercase italic">Cart ({totalItems})</h2>
            <button onClick={onClose} className="p-2 hover:rotate-90 transition-transform duration-300">
              <X size={28} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center space-y-6 opacity-30">
                <ShoppingBag size={64} strokeWidth={1} />
                <p className="text-xs font-bold tracking-[0.4em] uppercase">Your cart is empty</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex gap-6 group">
                  <div className="w-24 h-32 bg-gray-100 dark:bg-zinc-900 flex-shrink-0 overflow-hidden shadow-sm">
                    <img src={item.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={item.name} />
                  </div>

                  <div className="flex flex-col justify-between flex-1 py-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-black tracking-widest uppercase leading-tight max-w-[180px]">{item.name}</h4>
                      <button onClick={() => removeFromCart(item.id)} className="opacity-40 hover:opacity-100 text-red-600 dark:text-red-500 transition-opacity p-1" title="Remove item">
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex items-center border border-gray-200 dark:border-zinc-800 px-3 py-1.5 space-x-5">
                        <button onClick={() => updateQuantity(item.id, -1)} className="hover:scale-125 transition-transform">
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="hover:scale-125 transition-transform">
                          <Plus size={14} />
                        </button>
                      </div>

                      <p className="text-base font-black tracking-tighter italic">Rp {(item.price * item.quantity).toLocaleString("id-ID")}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-8 border-t border-gray-100 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/30">
              <div className="flex justify-between items-center mb-8">
                <span className="text-xs font-bold tracking-[0.3em] opacity-50 uppercase">Subtotal</span>
                <span className="text-2xl font-black tracking-tighter">Rp {totalPrice.toLocaleString("id-ID")}</span>
              </div>
              <Link href="/checkout" onClick={onClose}>
                <button className="w-full bg-black dark:bg-white text-white dark:text-black py-6 text-xs font-black tracking-[0.4em] uppercase hover:opacity-90 transition-all flex items-center justify-center gap-4 group">
                  Proceed To Checkout
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;
