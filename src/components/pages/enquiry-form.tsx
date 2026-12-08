"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site";

const fieldClassName =
  "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[15px] text-navy-950 outline-none transition duration-300 ease-out placeholder:text-slate-400 focus:border-accent-400 focus:ring-4 focus:ring-accent-100";

export function EnquiryForm() {
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const requirement = String(formData.get("requirement") ?? "").trim();

    if (!name || !phone || !requirement) {
      setSubmitted(false);
      setError("Please add your name, phone number and requirement.");
      return;
    }

    const company = String(formData.get("company") ?? "").trim();
    const message = [
      `Hi ZOOM TECHNOLOGIES, I'm ${name}.`,
      company ? `Company / site: ${company}.` : "",
      `Phone: ${phone}.`,
      `Requirement: ${requirement}`,
    ]
      .filter(Boolean)
      .join(" ");

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    event.currentTarget.reset();
    setError("");
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-950 sm:text-[1.75rem]">
            Tell us what you need
          </h2>
          <p className="mt-2 max-w-lg text-[14.5px] leading-7 text-slate-500">
            Share a few details and we&apos;ll open a WhatsApp enquiry with your
            request ready to send.
          </p>
        </div>
        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600 sm:flex">
          <Send className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="text-[13.5px] font-semibold text-navy-950">
          Your name <span className="text-accent-600">*</span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClassName}
            placeholder="e.g. Aamer Khan"
          />
        </label>
        <label className="text-[13.5px] font-semibold text-navy-950">
          Phone number <span className="text-accent-600">*</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={fieldClassName}
            placeholder="e.g. +91 9028 928 097"
          />
        </label>
        <label className="text-[13.5px] font-semibold text-navy-950 sm:col-span-2">
          Company or site
          <input
            name="company"
            type="text"
            autoComplete="organization"
            className={fieldClassName}
            placeholder="Office, home, institution or project name"
          />
        </label>
        <label className="text-[13.5px] font-semibold text-navy-950 sm:col-span-2">
          How can we help? <span className="text-accent-600">*</span>
          <textarea
            name="requirement"
            required
            rows={4}
            className={`${fieldClassName} resize-y`}
            placeholder="Tell us about your CCTV, access control, networking or training requirement"
          />
        </label>
      </div>

      <div aria-live="polite">
        {error ? (
          <p
            className="mt-4 text-[14px] font-medium text-accent-700"
            role="alert"
          >
            {error}
          </p>
        ) : null}
        {submitted ? (
          <p
            className="mt-4 flex items-center gap-2 text-[14px] font-medium text-navy-800"
            role="status"
          >
            <CheckCircle2
              className="h-4 w-4 text-accent-600"
              aria-hidden="true"
            />
            WhatsApp opened with your enquiry details.
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className={`${buttonStyles.primary} mt-6 w-full sm:w-auto`}
      >
        Send enquiry on WhatsApp
        <Send
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </form>
  );
}
