import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { softwareApplicationSchema } from "@/lib/schema";
import { APP_SIGNUP_URL } from "@/lib/constants";
import FeatureCard from "@/components/FeatureCard";

export const metadata: Metadata = buildMetadata({
  title: "Features — Everything You Need to Outprepare Your Opponent",
  description:
    "Explore Mbaku Preparatory's full feature set: game import from Chess.com, Lichess and Chess-Results, opening repertoire analysis, weakness detection, and structured prep reports.",
  path: "/features",
});

const schema = softwareApplicationSchema();

const FEATURE_GROUPS = [
  {
    label: "Import & data",
    heading: "Get your opponent's full game history — fast.",
    subheading:
      "Stop copy-pasting PGNs and hunting for games across different sites. Mbaku pulls it all in automatically.",
    features: [
      {
        icon: "⚡",
        title: "Chess.com import",
        description:
          "Enter any Chess.com username and Mbaku imports their recent game history instantly via the Chess.com API. Standard, rapid, and blitz games all included.",
        highlight: true,
      },
      {
        icon: "🦔",
        title: "Lichess import",
        description:
          "Full integration with the Lichess API. All time controls, all variants — we surface the games that matter for classical and standard prep.",
        highlight: true,
      },
      {
        icon: "🏆",
        title: "OTB / Chess-Results import",
        description:
          "Search by player name on Chess-Results to pull over-the-board tournament results. Perfect for tournament prep where online ratings don't tell the whole story.",
        highlight: true,
      },
      {
        icon: "🔄",
        title: "Multi-source merge",
        description:
          "Playing an opponent who splits their games between platforms? Mbaku merges data across sources to give you the most complete picture possible.",
      },
    ],
  },
  {
    label: "Analysis",
    heading: "Understand what your opponent actually plays.",
    subheading:
      "Raw game data is noise. Mbaku turns it into signal — the specific patterns, tendencies, and habits that define how your opponent approaches the board.",
    features: [
      {
        icon: "🧭",
        title: "Opening repertoire map",
        description:
          "See a visual breakdown of your opponent's opening choices as both White and Black. Move-by-move frequency data shows exactly which lines they favour and how often they reach them.",
        highlight: true,
      },
      {
        icon: "📊",
        title: "Win rate by line",
        description:
          "It's not just what they play — it's how well they play it. See win rates broken down by specific opening lines so you can target the positions where they underperform.",
        highlight: true,
      },
      {
        icon: "🎯",
        title: "Weakness detection",
        description:
          "Identify the exact move or position where their results drop off. Where do they go wrong in the Berlin? What's their win rate after the Najdorf? Mbaku surfaces it clearly.",
        highlight: true,
      },
      {
        icon: "📈",
        title: "Repertoire trends",
        description:
          "Has your opponent recently switched to the King's Indian? Dropped the French? Trend analysis shows how their repertoire has evolved over the last 3, 6, and 12 months.",
      },
      {
        icon: "⏱",
        title: "Time pressure patterns",
        description:
          "For online games, we analyse where they spend clock time and where they play quickly — an indicator of preparation depth and potential time trouble tendencies.",
      },
      {
        icon: "🔍",
        title: "Critical deviation detection",
        description:
          "Find the move where your opponent regularly diverges from theory — often the exact moment where their preparation ends and improvisation begins.",
      },
    ],
  },
  {
    label: "Reporting",
    heading: "A prep report you can actually use.",
    subheading:
      "Information is only useful if it's actionable. Mbaku's output is structured for quick absorption before a game, not a research project.",
    features: [
      {
        icon: "📋",
        title: "Prep summary card",
        description:
          "The flagship output: a clean, structured prep card with your opponent's repertoire, win rates, key weaknesses, and a recommended preparation line. Shareable and printable.",
        highlight: true,
      },
      {
        icon: "💡",
        title: "Recommended prep lines",
        description:
          "Based on win rates and weakness detection, Mbaku recommends specific opening lines for you to prepare. Not generic advice — targeted recommendations based on your specific opponent.",
        highlight: true,
      },
      {
        icon: "📤",
        title: "Export & share",
        description:
          "Download your prep report, share it with a coach, or export the opening data to your favourite training tool. Your prep, your workflow.",
      },
    ],
  },
];

export default function FeaturesPage() {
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
            Features
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f0f4ff] leading-tight mb-6">
            Turn opponent games into{" "}
            <span className="text-[#0074c5] glow-text">real preparation.</span>
          </h1>
          <p className="text-xl text-[#9ba3bf] max-w-2xl mx-auto mb-10 leading-relaxed">
            Every feature in Mbaku Preparatory is built around one outcome:
            helping you walk into your next game knowing exactly what to expect.
          </p>
          <a
            href={APP_SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0074c5] hover:bg-[#0ea5e9] text-white font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_#0074c550]"
          >
            Try it free <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Feature groups */}
      {FEATURE_GROUPS.map((group, gi) => (
        <section
          key={group.label}
          className={`py-24 lg:py-32 ${gi % 2 === 1 ? "bg-[#161627]" : ""}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14 reveal">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-3">
                {group.label}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f4ff] mb-4 leading-tight">
                {group.heading}
              </h2>
              <p className="text-lg text-[#9ba3bf] leading-relaxed">
                {group.subheading}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {group.features.map((feature, fi) => (
                <div
                  key={feature.title}
                  className={`reveal reveal-delay-${(fi % 3) + 1}`}
                >
                  <FeatureCard
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    highlight={feature.highlight}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Internal links */}
      <section className="py-20 bg-[#161627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                href: "/how-it-works",
                icon: "🗺",
                title: "See how it works",
                desc: "Walk through the prep workflow step by step.",
              },
              {
                href: "/faq",
                icon: "❓",
                title: "Read the FAQ",
                desc: "Common questions about platforms, accuracy, and data.",
              },
              {
                href: "/blog/how-to-prepare-for-a-chess-opponent",
                icon: "📖",
                title: "Prep guide",
                desc: "Our complete guide to opponent preparation.",
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-start gap-4 bg-[#1c1c32] border border-[#252540] hover:border-[#0074c5] rounded-xl p-6 transition-all duration-200 hover:shadow-[0_0_24px_#0074c515]"
              >
                <span className="text-2xl" aria-hidden="true">
                  {link.icon}
                </span>
                <div>
                  <p className="font-semibold text-[#f0f4ff] group-hover:text-[#0ea5e9] transition-colors mb-1">
                    {link.title}
                  </p>
                  <p className="text-sm text-[#9ba3bf]">{link.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#f0f4ff] mb-4">
            Ready to stop guessing?
          </h2>
          <p className="text-[#9ba3bf] mb-8">
            Start your first prep in under a minute. No setup. No credit card.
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
