"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { SHIPMENT_CATEGORIES } from "@/data/site-content";

interface FormState {
  name: string;
  email: string;
  phone: string;
  destination: string;
  category: string;
  message: string;
  privacyAccepted: boolean;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  category: "International courier",
  message: "",
  privacyAccepted: false,
};

export function EnquiryForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and shipment details.");
      return;
    }

    if (!form.privacyAccepted) {
      setStatus("error");
      setFeedback("Please accept the Privacy Policy to submit your enquiry.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Unable to send enquiry right now. Please call (+91) 7995707796 or message us on WhatsApp."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Your dispatch enquiry has been sent. Our Hyderabad team will respond shortly."
      );
      setForm(initialState);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your enquiry. Please call (+91) 7995707796 or email v.durgaprasad0108@gmail.com."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="enquiry-name"
            className="mono-kicker block text-black/70 mb-2"
          >
            Name *
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="What's your name?"
            className="w-full border border-hairline bg-white px-4 py-3 text-base sm:text-sm text-black placeholder:text-muted focus:border-black focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="mono-kicker block text-black/70 mb-2"
          >
            Email *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="What's your email?"
            className="w-full border border-hairline bg-white px-4 py-3 text-base sm:text-sm text-black placeholder:text-muted focus:border-black focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="enquiry-destination"
            className="mono-kicker block text-black/70 mb-2"
          >
            Destination Country / City
          </label>
          <input
            id="enquiry-destination"
            name="destination"
            type="text"
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
            placeholder="e.g. USA, UK, UAE, Mumbai"
            className="w-full border border-hairline bg-white px-4 py-3 text-base sm:text-sm text-black placeholder:text-muted focus:border-black focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-category"
            className="mono-kicker block text-black/70 mb-2"
          >
            Item Category
          </label>
          <select
            id="enquiry-category"
            name="category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full border border-hairline bg-white px-4 py-3 text-base sm:text-sm text-black focus:border-black focus:outline-none transition-colors"
          >
            <option value="International courier">International courier</option>
            <option value="Domestic courier">Domestic courier</option>
            <option value="Doorstep pickup">Doorstep pickup (Hyderabad)</option>
            {SHIPMENT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.title}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-phone"
          className="mono-kicker block text-black/70 mb-2"
        >
          Phone / WhatsApp (Optional)
        </label>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+91 ..."
          className="w-full border border-hairline bg-white px-4 py-3 text-base sm:text-sm text-black placeholder:text-muted focus:border-black focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="mono-kicker block text-black/70 mb-2"
        >
          Message *
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Write your message... (destination, approximate weight, and item details)"
          className="w-full border border-hairline bg-white px-4 py-3 text-base sm:text-sm text-black placeholder:text-muted focus:border-black focus:outline-none transition-colors resize-y"
        />
      </div>

      <div className="flex items-start gap-3 pt-1">
        <input
          id="enquiry-privacy"
          name="privacyAccepted"
          type="checkbox"
          checked={form.privacyAccepted}
          onChange={(e) => setForm({ ...form, privacyAccepted: e.target.checked })}
          className="mt-1 h-4 w-4 accent-black border-hairline rounded-none"
        />
        <label htmlFor="enquiry-privacy" className="text-xs text-black/70 leading-relaxed">
          I consent to use of provided personal data for the purpose of responding
          to the request as described in{" "}
          <Link
            href="/privacy-policy"
            className="text-black underline underline-offset-2 hover:text-black/70"
          >
            Privacy Policy
          </Link>{" "}
          which I have read. I may withdraw my consent at any time.
        </label>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs text-emerald-950"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-black text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] transition-all hover:bg-neutral-800 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <span>Send Dispatch Enquiry</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>
    </form>
  );
}
