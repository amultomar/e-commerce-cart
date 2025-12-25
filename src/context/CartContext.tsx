import { createContext, useContext, useState } from "react";

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (product: any) => {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id);
      if (found) {
        return prev.map(p =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const increase = (id: number) =>
    setCart(c => c.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));

  const decrease = (id: number) =>
    setCart(c =>
      c
        .map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i)
        .filter(i => i.qty > 0)
    );

  const remove = (id: number) =>
    setCart(c => c.filter(i => i.id !== id));

  return (
    <CartContext.Provider value={{ cart, addToCart, increase, decrease, remove }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
