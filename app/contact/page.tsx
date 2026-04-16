import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { contactPageSchema } from "@/lib/schema";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Get in Touch",
  description:
    "Have a question about Mbaku Preparatory? Want to report an issue or give feedback? Send us a message — we typically respond within one business day.",
  path: "/contact",
});

const schema = contactPageSchema();

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 chess-grid">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-4">
            Contact
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#f0f4ff] leading-tight mb-5">
            Let&apos;s talk.
          </h1>
          <p className="text-xl text-[#9ba3bf] leading-relaxed max-w-xl mx-auto">
            Questions, feedback, bug reports, partnership enquiries — we&apos;re listening.
            We typically respond within one business day.
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="py-16 pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left: info */}
            <aside className="lg:col-span-1 space-y-8" aria-label="Contact information">
              <div className="bg-[#1c1c32] border border-[#252540] rounded-xl p-6">
                <h2 className="font-semibold text-[#f0f4ff] mb-4">Common enquiries</h2>
                <ul className="space-y-3 text-sm text-[#9ba3bf]" role="list">
                  {[
                    "Platform bugs or issues",
                    "Account or billing questions",
                    "Feature requests",
                    "Partnership proposals",
                    "Press & media",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-[#0074c5]" aria-hidden="true">♟</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#1c1c32] border border-[#252540] rounded-xl p-6">
                <h2 className="font-semibold text-[#f0f4ff] mb-2">Response time</h2>
                <p className="text-sm text-[#9ba3bf]">
                  We aim to respond to all messages within one business day.
                </p>
              </div>

              <div className="bg-[#1c1c32] border border-[#252540] rounded-xl p-6">
                <h2 className="font-semibold text-[#f0f4ff] mb-3">Before you write</h2>
                <div className="space-y-2">
                  <Link
                    href="/faq"
                    className="flex items-center gap-2 text-sm text-[#0074c5] hover:text-[#0ea5e9] transition-colors"
                  >
                    <span aria-hidden="true">→</span> Check the FAQ
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="flex items-center gap-2 text-sm text-[#0074c5] hover:text-[#0ea5e9] transition-colors"
                  >
                    <span aria-hidden="true">→</span> How it works guide
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right: form */}
            <div className="lg:col-span-2">
              <div className="bg-[#1c1c32] border border-[#252540] rounded-2xl p-8">
                <h2 className="text-xl font-bold text-[#f0f4ff] mb-6">
                  Send us a message
                </h2>

                {/*
                  HubSpot Forms embed (alternative to the API route below):
                  To use HubSpot instead, replace the <ContactForm /> below with:

                  <div id="hubspot-form-container"></div>
                  and add this to your layout or a useEffect:
                  hbspt.forms.create({
                    portalId: process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID,   // <-- replace
                    formId: process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID,       // <-- replace
                    target: '#hubspot-form-container',
                  });
                  See: https://developers.hubspot.com/docs/cms/building-blocks/forms
                */}

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
