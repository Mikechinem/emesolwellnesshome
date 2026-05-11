"use client";

import { FormEvent, useState } from "react";
import { packages } from "@/data/sales-page";
import { trackBrowserEvent } from "@/lib/analytics/meta-pixel";
import { createWhatsAppOrderUrl } from "@/lib/whatsapp";

type LeadPayload = {
  fullName: string;
  phone: string;
  whatsapp: string;
  state: string;
  address: string;
  packageId: string;
  paymentOption: string;
  sourcePage: string;
};

type OrderFormStandardProps = {
  cta?: string;
  sourcePage?: string;
};

export function OrderFormStandard({
  cta = "Order Now — Pay When It Arrives",
  sourcePage = "emesolwellness-home-sales-page",
}: OrderFormStandardProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedPackageDefault = packages[0]?.id || "single";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    const payload: LeadPayload = {
      fullName: String(formData.get("fullName") || ""),
      phone: String(formData.get("phone") || ""),
      whatsapp: String(formData.get("whatsapp") || ""),
      state: String(formData.get("state") || ""),
      address: String(formData.get("address") || ""),
      packageId: String(formData.get("packageId") || selectedPackageDefault),
      paymentOption: String(formData.get("paymentOption") || ""),
      sourcePage,
    };

    const whatsappUrl = createWhatsAppOrderUrl(payload);

    try {
      trackBrowserEvent("Order_Submit_Start", {
        packageId: payload.packageId,
        state: payload.state,
      });

      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      trackBrowserEvent("Lead", {
        packageId: payload.packageId,
        state: payload.state,
      });

      window.location.href = result.redirectUrl || whatsappUrl;
    } catch {
      // Even if the API fails, still send the buyer to WhatsApp with their order details.
      window.location.href = whatsappUrl;
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.5rem] bg-white p-4 shadow-xl ring-1 ring-black/5 sm:rounded-[2rem] sm:p-6 lg:p-7"
    >
      <div className="rounded-[1.25rem] bg-[#F0FDF4] p-4 sm:rounded-[1.5rem] sm:p-5">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#15803D] sm:text-sm">
          Secure order form
        </p>

        <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0F2A1D]">
          Enter your delivery details
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Our support team will contact you to confirm your order before
          dispatch.
        </p>
      </div>

      <div className="mt-5 grid gap-4">
        <input
          name="fullName"
          required
          placeholder="Full name"
          onFocus={() => trackBrowserEvent("Form_Start")}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base outline-none transition focus:border-[#15803D] focus:ring-4 focus:ring-green-100"
        />

        <input
          name="phone"
          required
          placeholder="Phone number"
          inputMode="tel"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base outline-none transition focus:border-[#15803D] focus:ring-4 focus:ring-green-100"
        />

        <input
          name="whatsapp"
          placeholder="WhatsApp number if different"
          inputMode="tel"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base outline-none transition focus:border-[#15803D] focus:ring-4 focus:ring-green-100"
        />

        <input
          name="state"
          required
          placeholder="State"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base outline-none transition focus:border-[#15803D] focus:ring-4 focus:ring-green-100"
        />

        <textarea
          name="address"
          required
          placeholder="Full delivery address"
          className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base outline-none transition focus:border-[#15803D] focus:ring-4 focus:ring-green-100"
        />

        <select
          name="packageId"
          required
          defaultValue={selectedPackageDefault}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base outline-none transition focus:border-[#15803D] focus:ring-4 focus:ring-green-100"
        >
          {packages.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} — {item.price}
            </option>
          ))}
        </select>

        <select
          name="paymentOption"
          required
          defaultValue="pay-on-delivery"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base outline-none transition focus:border-[#15803D] focus:ring-4 focus:ring-green-100"
        >
          <option value="pay-on-delivery">
            Pay on Delivery where available
          </option>
          <option value="bank-transfer">Bank Transfer</option>
          <option value="confirm-on-whatsapp">Confirm on WhatsApp first</option>
        </select>
      </div>

      {error && (
        <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 min-h-14 w-full rounded-full bg-[#15803D] px-5 py-4 text-sm font-black leading-tight text-white shadow-[0_16px_34px_rgba(21,128,61,0.28)] transition hover:-translate-y-0.5 hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
      >
        {loading ? "Sending You To WhatsApp..." : cta}
      </button>

      <p className="mt-4 text-center text-xs leading-5 text-slate-500">
        After submitting, WhatsApp will open with your order details already
        filled in.
      </p>
    </form>
  );
}