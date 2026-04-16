"use client";

import { useState, useRef } from "react";

type FormState = "idle" | "loading" | "success" | "error";

// NOTE: To enable HubSpot Forms embed instead of the API route approach,
// uncomment the useEffect below and set NEXT_PUBLIC_HUBSPOT_PORTAL_ID and
// NEXT_PUBLIC_HUBSPOT_FORM_ID in your .env.local file.
// The current implementation uses a direct API route + Make.com webhook.

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      source: (form.elements.namedItem("source") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error || "Something went wrong. Please try again.");
      }

      setState("success");
      formRef.current?.reset();
    } catch (err) {
      setState("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  if (state === "success") {
    return (
      <div className="text-center py-16 px-8 bg-[#1c1c32] border border-[#22c55e40] rounded-2xl">
        <div className="text-5xl mb-4" aria-hidden="true">♟</div>
        <h3 className="text-2xl font-bold text-[#f0f4ff] mb-2">Message received.</h3>
        <p className="text-[#9ba3bf]">
          We&apos;ll be in touch within one business day. Time to study some openings while you wait.
        </p>
        <button
          className="mt-6 text-sm text-[#0074c5] hover:text-[#0ea5e9] underline underline-offset-4 transition-colors"
          onClick={() => setState("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* reCAPTCHA NOTE: To enable invisible reCAPTCHA v2, install react-google-recaptcha,
          wrap this form with the RecaptchaRef, and send the token with the API request.
          Set NEXT_PUBLIC_RECAPTCHA_SITE_KEY in .env.local. */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#9ba3bf] mb-1.5">
            Name <span className="text-[#f59e0b]" aria-label="required">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className="w-full bg-[#1c1c32] border border-[#2e2e55] rounded-lg px-4 py-3 text-[#f0f4ff] placeholder-[#5c6478] text-sm focus:outline-none focus:border-[#0074c5] focus:ring-1 focus:ring-[#0074c540] transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#9ba3bf] mb-1.5">
            Email <span className="text-[#f59e0b]" aria-label="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full bg-[#1c1c32] border border-[#2e2e55] rounded-lg px-4 py-3 text-[#f0f4ff] placeholder-[#5c6478] text-sm focus:outline-none focus:border-[#0074c5] focus:ring-1 focus:ring-[#0074c540] transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-[#9ba3bf] mb-1.5">
          Organisation{" "}
          <span className="text-[#5c6478] font-normal">(optional)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder="Chess club, FIDE, school..."
          className="w-full bg-[#1c1c32] border border-[#2e2e55] rounded-lg px-4 py-3 text-[#f0f4ff] placeholder-[#5c6478] text-sm focus:outline-none focus:border-[#0074c5] focus:ring-1 focus:ring-[#0074c540] transition-colors"
        />
      </div>

      <div>
        <label htmlFor="source" className="block text-sm font-medium text-[#9ba3bf] mb-1.5">
          How did you hear about us?{" "}
          <span className="text-[#5c6478] font-normal">(optional)</span>
        </label>
        <select
          id="source"
          name="source"
          className="w-full bg-[#1c1c32] border border-[#2e2e55] rounded-lg px-4 py-3 text-[#f0f4ff] text-sm focus:outline-none focus:border-[#0074c5] focus:ring-1 focus:ring-[#0074c540] transition-colors appearance-none"
        >
          <option value="" className="text-[#5c6478]">Select an option</option>
          <option value="google">Google / Search</option>
          <option value="reddit">Reddit</option>
          <option value="chess_com">Chess.com forums</option>
          <option value="lichess">Lichess</option>
          <option value="friend">Friend or colleague</option>
          <option value="twitter">Twitter / X</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#9ba3bf] mb-1.5">
          Message <span className="text-[#f59e0b]" aria-label="required">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us what's on your mind..."
          className="w-full bg-[#1c1c32] border border-[#2e2e55] rounded-lg px-4 py-3 text-[#f0f4ff] placeholder-[#5c6478] text-sm focus:outline-none focus:border-[#0074c5] focus:ring-1 focus:ring-[#0074c540] transition-colors resize-none"
        />
      </div>

      {state === "error" && (
        <div
          role="alert"
          className="bg-red-900/20 border border-red-500/40 text-red-300 text-sm rounded-lg px-4 py-3"
        >
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="w-full bg-[#0074c5] hover:bg-[#0ea5e9] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_#0074c540] flex items-center justify-center gap-2"
      >
        {state === "loading" ? (
          <>
            <svg
              className="animate-spin w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Sending...
          </>
        ) : (
          "Send message"
        )}
      </button>

      <p className="text-xs text-[#5c6478] text-center">
        We typically respond within one business day.
      </p>
    </form>
  );
}
