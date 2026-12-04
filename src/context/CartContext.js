"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";

const CART_STORAGE_KEY = "khaythub_cart";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [toastProduct, setToastProduct] = useState(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore malformed storage data
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!toastProduct) return;
    const timer = setTimeout(() => {
      setToastProduct(null);
    }, 3500);
    return () => clearTimeout(timer);
  }, [toastProduct]);

  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          volume: product.volume,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
    setToastProduct(product);
  };

  const updateQuantity = (productId, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: nextQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const total = subtotal;

  return (
    <CartContext.Provider
      value={{
        items,
        hydrated,
        cartCount,
        subtotal,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}

      {toastProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 sm:right-6 z-50 max-w-sm bg-[#351a24] border border-[#cd7786]/50 rounded-md shadow-xl px-4 py-3 flex items-center gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#cd7786] shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#f2e8d8] truncate">
              {toastProduct.name} added to cart
            </p>
            <Link
              href="/cart"
              onClick={() => setToastProduct(null)}
              className="text-xs text-[#cd7786] hover:underline"
            >
              View Cart ({cartCount})
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setToastProduct(null)}
            aria-label="Dismiss notification"
            className="text-[#f2e8d8]/70 hover:text-[#f2e8d8] p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}

