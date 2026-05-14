"use client";
import { createContext, useContext, useState, ReactNode } from 'react';

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (course: any) => {
    setCart((prev) => [...prev, course]);
    alert(`${course.title} cart mein add ho gaya!`);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);