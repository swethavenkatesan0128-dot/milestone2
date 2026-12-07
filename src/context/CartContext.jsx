import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const readCart = () => {
  try { return JSON.parse(localStorage.getItem("shoply-cart") || "[]"); }
  catch { return []; }
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);
  useEffect(() => { localStorage.setItem("shoply-cart", JSON.stringify(cart)); }, [cart]);

  const addToCart = (product) => setCart(current => {
    const found = current.find(item => item.id === product.id);
    return found
      ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...product, quantity: 1 }];
  });
  const changeQty = (id, delta) => setCart(current =>
    current.map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter(item => item.quantity > 0));
  const remove = id => setCart(current => current.filter(item => item.id !== id));
  const clear = () => setCart([]);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ cart, addToCart, changeQty, remove, clear, count, total }), [cart, count, total]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);