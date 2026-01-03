"use client";
import React, { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartSidebar from "./CartSidebar";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { cart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: "COLLECTIONS", href: "/collections" },
    { name: "LOOKBOOK", href: "/lookbook" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <>
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 border-b border-gray-100 dark:border-zinc-800 sticky top-0 bg-white/90 dark:bg-black/90 backdrop-blur-md z-[60] text-black dark:text-white transition-colors duration-300">
        <div className="md:hidden flex-1" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} className="cursor-pointer" /> : <Menu size={24} className="cursor-pointer" />}
        </div>

        <div className="flex-1 text-center md:text-left">
          <Link href="/" className="text-2xl font-black tracking-tighter italic">
            CRONCH.ID
          </Link>
        </div>

        <div className="hidden md:flex flex-1 justify-center space-x-12 text-[11px] font-bold tracking-[0.3em]">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="hover:line-through transition-all uppercase">
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-1 justify-end items-center space-x-5">
          <div className="hidden md:block text-[11px] font-bold tracking-widest border-b border-black dark:border-white cursor-pointer uppercase font-sans">LOGIN</div>

          <button onClick={() => setIsCartOpen(true)} className="relative group p-1">
            <ShoppingBag size={20} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
            {totalItems > 0 && <span className="absolute -top-1 -right-1 bg-black dark:bg-white text-white dark:text-black text-[8px] w-4 h-4 flex items-center justify-center rounded-full font-bold transition-colors">{totalItems}</span>}
          </button>
        </div>
      </nav>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <div
        className={`fixed inset-0 bg-white dark:bg-black z-[55] flex flex-col items-center justify-center transition-transform duration-500 ease-in-out ${
          isMenuOpen ? "translate-y-0" : "-translate-y-full"
        } md:hidden text-black dark:text-white`}
      >
        <div className="flex flex-col space-y-8 text-center">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-3xl font-black tracking-tighter hover:italic transition-all uppercase">
              {link.name}
            </Link>
          ))}
          <Link href="/login" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold tracking-widest border-b border-black dark:border-white mx-auto pt-4 uppercase">
            LOGIN
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
