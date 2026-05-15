"use client"; // Client side par localStorage use karne ke liye zaroori hai

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);

  // Page load hote hi localStorage se data uthana
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(data);
  }, []);

  // Item delete karne ka function
  const removeItem = (index: number) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    
    // Navbar count ko update karne ke liye signal
    window.dispatchEvent(new Event('storage'));
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price || 0), 0);

  return (
    <div className="min-h-screen bg-[#F3F4FD] pt-32 pb-20 px-4">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <ShoppingBag className="text-[#5C51EF]" size={32} />
          <h1 className="text-3xl font-black text-[#0D082C]">Shopping Cart</h1>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <div key={index} className="bg-white p-5 rounded-[24px] shadow-sm border border-gray-100 flex items-center gap-5">
                  <img src={item.image || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=200"} 
                       className="w-24 h-20 rounded-xl object-cover" alt={item.title} />
                  <div className="flex-grow">
                    <h3 className="font-bold text-[#0D082C] text-lg leading-tight">{item.title}</h3>
                    <p className="text-[#5C51EF] font-black mt-1 text-xl">${item.price || "0"}</p>
                  </div>
                  <button 
                    onClick={() => removeItem(index)}
                    className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all border-none bg-transparent cursor-pointer"
                  >
                    <Trash2 size={22} />
                  </button>
                </div>
              ))}
            </div>

            {/* Summary Box */}
            <div className="bg-white p-8 rounded-[32px] shadow-xl border border-gray-100 h-fit sticky top-32">
              <h3 className="text-xl font-black text-[#0D082C] mb-6">Order Summary</h3>
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-500 font-medium">Total Price</span>
                <span className="text-3xl font-black text-[#5C51EF]">${totalPrice}</span>
              </div>
              <button className="w-full bg-[#5C51EF] text-white py-4 rounded-xl font-bold shadow-lg hover:bg-[#4338CA] transition-all flex items-center justify-center gap-2 border-none cursor-pointer mb-4">
                Checkout Now <ArrowRight size={20} />
              </button>
              <Link href="/" className="block text-center text-gray-500 font-bold text-sm no-underline hover:text-[#0D082C]">
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[40px] shadow-sm border border-gray-100">
            <div className="bg-[#F1F0FF] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} className="text-[#5C51EF]" />
            </div>
            <h2 className="text-2xl font-black text-[#0D082C]">Your cart is empty!</h2>
            <p className="text-gray-500 mt-2 mb-8">Looks like you haven't added any courses yet.</p>
            <Link href="/" className="bg-[#5C51EF] text-white px-10 py-4 rounded-full font-bold shadow-lg no-underline hover:bg-[#4338CA] transition-all">
              Explore Courses
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}