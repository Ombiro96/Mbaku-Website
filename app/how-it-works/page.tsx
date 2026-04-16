import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { howToSchema } from "@/lib/schema";
import { APP_SIGNUP_URL } from "@/lib/constants";
import MockPrepCard from "@/components/MockPrepCard";

export const metadata: Metadata = buildMetadata({
  title: "How It Works — Prepare for Any Opponent in Minutes",
  description:
    "Learn how Mbaku Preparatory works: import your opponent's games, run opening analysis, and get a structured prep report — in three simple steps.",
  path: "/how-it-works",
});

const schema = howToSchema();

const STEPS = [
  {
    id: "step-1",
    number: 1,
    icon: "🔍",
    title: "Enter your opponent",
    shortTitle: "Enter opponent",
    body: `Start by entering your opponent's username. If they play on Chess.com or Lichess, just type in their handle. For over-the-board players with a Chess-Results profile, search by their full name.

You can enter multiple usernames if your opponent plays on more than one platform — Mbaku will merge the data into a single unified profile so you get the full picture.`,
    detail: [
      "Chess.com username — any time control",
      "Lichess username — classical, rapid, blitz",
      "Chess-Results name — OTB tournament history",
      "Multiple sources merged automatically",
    ],
  },
  {
    id: "step-2",
    number: 2,
    icon: "⚡",
    title: "We analyse their games",
    shortTitle: "Analysis runs",
    body: `Once you submit, Mbaku fetches your opponent's recent game history and runs opening analysis across all of it. We're not just counting moves — we're identifying patterns.

The analysis surfaces their opening repertoire as both White and Black, calculates win rates by specific line, detects where they deviate from theory, and flags positions where their results tend to drop off.`,
    detail: [
      "Full opening tree built from their game history",
      "Win/draw/loss rates by move and line",
      "Theory deviation points identified",
      "Trend analysis over time",
    ],
  },
  {
    id: "step-3",
    number: 3,
    icon: "📋",
    title: "Get your prep report",
    shortTitle: "Prep report ready",
    body: `In seconds, you have a structured prep report you can actually use before a game. Not a wall of raw data — a clear, actionable summary.

The report shows their main repertoire lines, their win rates, where they tend to struggle, and a recommended preparation direction tailored to what you should play against them. You can also export or share the report with a coach.`,
    detail: [
      "Clean prep summary card",
      "Recommended lines to prepare",
      "Specific weaknesses to target",
      "Exportable and shareable",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 chess-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-4">
            How it works
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f0f4ff] leading-tight mb-6">
            From zero to{" "}
            <span className="text-[#0074c5] glow-text">fully prepped.</span>
            <br />In under a minute.
          </h1>
          <p className="text-xl text-[#9ba3bf] max-w-2xl mx-auto mb-10 leading-relaxed">
            No databases to set up. No manual game review. Three steps,
            and you know your opponent.
          </p>

          {/* Step pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {STEPS.map((step) => (
              <a
                key={step.id}
                href={`#${step.id}`}
                className="inline-flex items-center gap-2 bg-[#1c1c32] border border-[#252540] hover:border-[#0074c5] px-4 py-2 rounded-full text-sm text-[#9ba3bf] hover:text-[#f0f4ff] transition-all"
              >
                <span className="w-5 h-5 rounded-full bg-[#0074c5] flex items-center justify-center text-white text-xs font-bold" aria-hidden="true">
                  {step.number}
                </span>
                {step.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      {STEPS.map((step, i) => (
        <section
          key={step.id}
          id={step.id}
          className={`py-24 lg:py-32 ${i % 2 === 1 ? "bg-[#161627]" : ""}`}
          aria-labelledby={`${step.id}-heading`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
              <div className={`reveal ${i % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#0074c5] flex items-center justify-center text-white font-bold text-xl shadow-[0_0_24px_#0074c540]">
                    {step.number}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#5c6478]">
                    Step {step.number} of 3
                  </span>
                </div>

                <span className="text-4xl mb-3 block" aria-hidden="true">
                  {step.icon}
                </span>
                <h2
                  id={`${step.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold text-[#f0f4ff] mb-5 leading-tight"
                >
                  {step.title}
                </h2>

                <div className="space-y-4 text-[#9ba3bf] leading-relaxed mb-8">
                  {step.body.split("\n\n").map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </div>

                <ul className="space-y-2.5" role="list">
                  {step.detail.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#9ba3bf]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0074c5] flex-shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual */}
              <div className={`reveal reveal-delay-2 ${i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                {step.number === 3 ? (
                  <MockPrepCard />
                ) : step.number === 1 ? (
                  // Input mock
                  <div className="max-w-md mx-auto bg-[#161627] border border-[#2e2e55] rounded-2xl p-8 shadow-2xl">
                    <p className="text-sm font-semibold text-[#9ba3bf] mb-4">Search for opponent</p>
                    <div className="space-y-3">
                      {[
                        { platform: "Chess.com", placeholder: "e.g. Magnus_Fan_99", icon: "♟" },
                        { platform: "Lichess", placeholder: "e.g. hikaru_subs", icon: "♞" },
                        { platform: "Chess-Results", placeholder: "e.g. Smith, John", icon: "♜" },
                      ].map((input) => (
                        <div key={input.platform}>
                          <label className="text-xs text-[#5c6478] mb-1 block">{input.platform}</label>
                          <div className="flex items-center gap-3 bg-[#1c1c32] border border-[#252540] rounded-lg px-4 py-3">
                            <span className="text-[#0074c5]" aria-hidden="true">{input.icon}</span>
                            <span className="text-sm text-[#5c6478]">{input.placeholder}</span>
                          </div>
                        </div>
                      ))}
                      <button
                        className="w-full bg-[#0074c5] text-white font-semibold py-3 rounded-lg mt-2 cursor-default"
                        aria-hidden="true"
                        tabIndex={-1}
                      >
                        Analyse opponent →
                      </button>
                    </div>
                  </div>
                ) : (
                  // Analysis in-progress mock
                  <div className="max-w-md mx-auto bg-[#161627] border border-[#2e2e55] rounded-2xl p-8 shadow-2xl">
                    <p className="text-sm font-semibold text-[#9ba3bf] mb-6">Analysing Magnus_Fan_99</p>
                    <div className="space-y-4">
                      {[
                        { label: "Fetching Chess.com games", done: true },
                        { label: "Fetching Lichess games", done: true },
                        { label: "Building opening tree", done: true },
                        { label: "Calculating win rates", done: false },
                        { label: "Detecting weaknesses", done: false },
                        { label: "Generating prep report", done: false },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? "bg-[#22c55e]" : "bg-[#252540] border border-[#2e2e55]"}`}>
                            {item.done && (
                              <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
                                <path d="M1 4L4 7L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>
                          <span className={`text-sm ${item.done ? "text-[#9ba3bf]" : "text-[#5c6478]"}`}>
                            {item.label}
                          </span>
                          {!item.done && (
                            <div className="flex gap-1 ml-auto" aria-hidden="true">
                              <div className="w-1 h-1 rounded-full bg-[#0074c5] animate-bounce" style={{ animationDelay: "0ms" }} />
                              <div className="w-1 h-1 rounded-full bg-[#0074c5] animate-bounce" style={{ animationDelay: "150ms" }} />
                              <div className="w-1 h-1 rounded-full bg-[#0074c5] animate-bounce" style={{ animationDelay: "300ms" }} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FAQ teaser */}
      <section className="py-20 bg-[#161627]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
          <h2 className="text-2xl font-bold text-[#f0f4ff] mb-4">
            Still have questions?
          </h2>
          <p className="text-[#9ba3bf] mb-8">
            Check the FAQ for answers about data accuracy, supported platforms, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/faq" className="inline-flex items-center gap-2 border border-[#2e2e55] hover:border-[#0074c5] text-[#f0f4ff] font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:bg-[#0074c510]">
              Read the FAQ →
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 text-[#9ba3bf] hover:text-[#f0f4ff] font-semibold px-6 py-3 transition-colors">
              Contact us →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#f0f4ff] mb-4">
            Prepare for your next opponent now.
          </h2>
          <p className="text-[#9ba3bf] mb-8">
            It takes less than a minute to get your first prep report. No setup required.
          </p>
          <a
            href={APP_SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#0074c5] hover:bg-[#0ea5e9] text-white font-bold px-8 py-4 rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_#0074c550]"
          >
            Get started free →
          </a>
        </div>
      </section>
    </>
  );
}
