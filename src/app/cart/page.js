"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";
import CheckoutModal from "@/components/CheckoutModal";

export default function CartPage() {
  const {
    items,
    hydrated,
    subtotal,
    total,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (!hydrated) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <p className="text-sm text-[#351a24]/70">Loading your cart...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="border-b border-[#862f46]/15 pb-6 mb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[#862f46] mb-2">
          Your Selection
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#351a24] tracking-wide font-medium">
          Shopping Cart
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-[#862f46]/15 rounded-md p-10 text-center max-w-lg mx-auto">
          <ShoppingBag className="w-10 h-10 text-[#862f46] mx-auto mb-4" />
          <h2 className="font-serif text-2xl text-[#351a24] mb-2">
            Your cart is currently empty
          </h2>
          <p className="text-sm text-[#351a24]/70 mb-6">
            Explore our collection of fine perfumes and concentrated attars to
            add items to your cart.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#862f46] text-[#f2e8d8] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#351a24] transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#862f46]/15 rounded-md p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-sm bg-[#f2e8d8] border border-[#862f46]/15 shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#862f46]">
                    {item.category} · {item.volume}
                  </p>
                  <h2 className="font-serif text-lg text-[#351a24] font-medium truncate">
                    {item.name}
                  </h2>
                  <p className="text-sm text-[#351a24]/80 mt-1">
                    {formatPrice(item.price)}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  {/* Quantity Controls */}
                  <div className="inline-flex items-center border border-[#862f46]/25 rounded-md bg-[#fcf7f0]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="p-2 text-[#351a24] hover:text-[#862f46] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span
                      aria-label="Quantity"
                      className="px-3 text-sm font-medium text-[#351a24] min-w-[2rem] text-center"
                    >
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="p-2 text-[#351a24] hover:text-[#862f46] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Line Subtotal */}
                  <div className="text-right min-w-[80px]">
                    <p className="text-sm font-semibold text-[#351a24]">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>

                  {/* Remove */}
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="p-2 text-[#351a24]/50 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="bg-white border border-[#862f46]/20 rounded-md p-6 space-y-5">
            <h2 className="font-serif text-xl text-[#351a24] tracking-wide border-b border-[#862f46]/15 pb-3 font-medium">
              Order Summary
            </h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-[#351a24]/80">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-[#351a24]/65 text-xs">
                <span>Delivery</span>
                <span>Calculated via WhatsApp</span>
              </div>
            </div>

            <div className="border-t border-[#862f46]/15 pt-4 flex items-center justify-between">
              <span className="text-sm uppercase tracking-[0.14em] text-[#351a24]">
                Total
              </span>
              <span className="text-xl font-semibold text-[#862f46]">
                {formatPrice(total)}
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-3 rounded-md bg-[#862f46] text-[#f2e8d8] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#351a24] transition-colors cursor-pointer"
              >
                Buy Now
              </button>

              <Link
                href="/shop"
                className="block w-full py-3 text-center rounded-md border border-[#862f46]/30 text-xs uppercase tracking-[0.16em] text-[#351a24] hover:border-[#862f46] hover:text-[#862f46] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      )}

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={items}
        total={total}
      />
    </div>
  );
}
