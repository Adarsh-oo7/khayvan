"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/data/products";

export default function CheckoutModal({ isOpen, onClose, items, total }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [launchedUrl, setLaunchedUrl] = useState("");

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    const digitsOnly = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!formData.address.trim()) {
      nextErrors.address = "Please enter your delivery address.";
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const buildWhatsAppMessage = () => {
    const itemLines = items.map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.volume}) x ${item.quantity} - ${formatPrice(
          item.price
        )} each (${formatPrice(item.price * item.quantity)})`
    );

    const lines = [
      `Hello ${siteConfig.brand.name}, I would like to place an order inquiry:`,
      "",
      "*Customer Details*",
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Delivery Address: ${formData.address.trim()}`,
      ...(formData.email.trim() ? [`Email: ${formData.email.trim()}`] : []),
      "",
      "*Order Items*",
      ...itemLines,
      "",
      `*Total Order Amount: ${formatPrice(total)}*`,
    ];

    return lines.join("\n");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    setLaunchedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="w-full max-w-lg bg-[#121118] border border-[#d4af37]/40 rounded-md shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#d4af37]/20 flex items-center justify-between">
          <h2
            id="checkout-modal-title"
            className="font-serif text-xl text-[#f4f4f5] tracking-wide"
          >
            WhatsApp Order Checkout
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout form"
            className="text-zinc-400 hover:text-[#d4af37] p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div>
            <label
              htmlFor="checkout-name"
              className="block text-xs uppercase tracking-[0.14em] text-zinc-300 mb-1.5"
            >
              Customer Name *
            </label>
            <input
              id="checkout-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full px-3.5 py-2.5 rounded-md bg-[#070709] border border-[#d4af37]/25 text-sm text-[#f4f4f5] placeholder:text-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-400">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-phone"
              className="block text-xs uppercase tracking-[0.14em] text-zinc-300 mb-1.5"
            >
              Phone Number *
            </label>
            <input
              id="checkout-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full px-3.5 py-2.5 rounded-md bg-[#070709] border border-[#d4af37]/25 text-sm text-[#f4f4f5] placeholder:text-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-address"
              className="block text-xs uppercase tracking-[0.14em] text-zinc-300 mb-1.5"
            >
              Delivery Address *
            </label>
            <textarea
              id="checkout-address"
              name="address"
              rows={3}
              value={formData.address}
              onChange={handleChange}
              placeholder="House/Flat no., Street, City, State, PIN Code"
              className="w-full px-3.5 py-2.5 rounded-md bg-[#070709] border border-[#d4af37]/25 text-sm text-[#f4f4f5] placeholder:text-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
            {errors.address && (
              <p className="mt-1 text-xs text-red-400">{errors.address}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-email"
              className="block text-xs uppercase tracking-[0.14em] text-zinc-300 mb-1.5"
            >
              Email (Optional)
            </label>
            <input
              id="checkout-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-md bg-[#070709] border border-[#d4af37]/25 text-sm text-[#f4f4f5] placeholder:text-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">{errors.email}</p>
            )}
          </div>

          <div className="pt-2 border-t border-[#d4af37]/15 flex items-center justify-between text-sm">
            <span className="text-zinc-400">
              Total ({items.reduce((sum, i) => sum + i.quantity, 0)} items)
            </span>
            <span className="text-base font-semibold text-[#d4af37]">
              {formatPrice(total)}
            </span>
          </div>

          {launchedUrl && (
            <div className="p-3 rounded-md bg-[#070709] border border-[#d4af37]/30 text-xs text-zinc-300 leading-relaxed">
              Your order summary has been prepared for WhatsApp. Please send the
              message in WhatsApp so our team can assist you. If WhatsApp did
              not open automatically,{" "}
              <a
                href={launchedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d4af37] underline"
              >
                click here to open WhatsApp
              </a>
              .
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-md border border-[#d4af37]/30 text-xs uppercase tracking-[0.14em] text-zinc-300 hover:border-[#d4af37] hover:text-[#f4f4f5] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-md bg-[#d4af37] text-[#070709] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#c9b06b] transition-colors cursor-pointer"
            >
              Continue to WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

