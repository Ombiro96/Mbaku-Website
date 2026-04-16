import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import {
  organizationSchema,
  softwareApplicationSchema,
  websiteSchema,
} from "@/lib/schema";
import { APP_SIGNUP_URL, APP_LOGIN_URL, BLOG_POSTS } from "@/lib/constants";
import MockPrepCard from "@/components/MockPrepCard";
import FeatureCard from "@/components/FeatureCard";
import BlogCard from "@/components/BlogCard";

export const metadata: Metadata = buildMetadata({
  title: "Prepare for Your Next Chess Opponent in Minutes",
  description:
    "Mbaku Preparatory imports your opponent's games from Chess.com, Lichess, and Chess-Results to give you a deep opening analysis and prep report — in seconds.",
  path: "/",
});

const jsonLd = [organizationSchema(), softwareApplicationSchema(), websiteSchema()];

export default function HomePage() {
  return (
    <>
      {/* JSON-LD */}
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden chess-grid pt-16">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0074c5] opacity-5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#f59e0b] opacity-3 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-[#0074c510] border border-[#0074c530] rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" aria-hidden="true" />
                <span className="text-sm text-[#9ba3bf]">Chess.com · Lichess · OTB / Chess-Results</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f0f4ff] leading-tight mb-6">
                Know what your opponent plays.{" "}
                <span className="text-[#0074c5] glow-text">Before they play it.</span>
              </h1>

              <p className="text-lg text-[#9ba3bf] leading-relaxed mb-8 max-w-lg">
                Mbaku Preparatory turns scattered online games into a sharp, structured prep report.
                Enter an opponent — get their opening patterns, tendencies, and weaknesses in seconds.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={APP_SIGNUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0074c5] hover:bg-[#0ea5e9] text-white font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_#0074c550] text-base"
                >
                  Start preparing free <span aria-hidden="true">→</span>
                </a>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center justify-center gap-2 border border-[#2e2e55] hover:border-[#0074c5] text-[#f0f4ff] font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 hover:bg-[#0074c510] text-base"
                >
                  See how it works
                </Link>
              </div>

              <p className="mt-5 text-sm text-[#5c6478]">
                No credit card needed.{" "}
                <a
                  href={APP_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0074c5] hover:text-[#0ea5e9] underline underline-offset-4 transition-colors"
                >
                  Already have an account?
                </a>
              </p>
            </div>

            {/* Right: MockPrepCard */}
            <div className="relative">
              <MockPrepCard />
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40" aria-hidden="true">
          <span className="text-xs text-[#9ba3bf] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#9ba3bf] to-transparent" />
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────── */}
      <section className="border-y border-[#252540] bg-[#161627]" aria-label="Supported platforms">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#5c6478]">Works with</span>
          {[
            { name: "Chess.com", icon: "♟" },
            { name: "Lichess", icon: "♞" },
            { name: "Chess-Results (OTB)", icon: "♜" },
          ].map((platform) => (
            <div key={platform.name} className="flex items-center gap-2 text-[#9ba3bf]">
              <span className="text-[#0074c5]" aria-hidden="true">{platform.icon}</span>
              <span className="font-medium">{platform.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PAIN / PROBLEM ───────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center reveal">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-4">The problem</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f0f4ff] mb-6 leading-tight">
              Most players walk into games completely blind.
            </h2>
            <p className="text-lg text-[#9ba3bf] leading-relaxed mb-10">
              You know your opponent&apos;s name. You might vaguely know they &quot;play e4&quot; or &quot;like the Sicilian.&quot;
              But you don&apos;t know their pet lines, their mistakes, or the exact moment where they tend to drift. That guesswork costs games.
            </p>
          </div>

          {/* Before / After */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="reveal reveal-delay-1 bg-[#1c1c32] border border-[#252540] rounded-2xl p-7">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-3 h-3 rounded-full bg-red-500" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#5c6478] uppercase tracking-wider">Before Mbaku</span>
              </div>
              <ul className="space-y-3" role="list">
                {[
                  "Scroll through 200 games manually",
                  "Guess which openings they play",
                  "No idea where their weaknesses are",
                  "Walk in underprepared and hope for the best",
                  "React instead of dictate",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#5c6478]">
                    <span className="text-red-500 mt-0.5 flex-shrink-0" aria-hidden="true">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal reveal-delay-2 bg-[#0074c508] border border-[#0074c530] rounded-2xl p-7 hover:shadow-[0_0_40px_#0074c515] transition-shadow">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-3 h-3 rounded-full bg-[#22c55e]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#0074c5] uppercase tracking-wider">After Mbaku</span>
              </div>
              <ul className="space-y-3" role="list">
                {[
                  "Import all their games in one click",
                  "See their exact opening repertoire",
                  "Know precisely where they go wrong",
                  "Walk in with a targeted prep plan",
                  "Control the game from move one",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#9ba3bf]">
                    <span className="text-[#22c55e] mt-0.5 flex-shrink-0" aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-[#161627]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-3">What you get</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f0f4ff] mb-4 leading-tight">
              Everything you need to outprepare your opponent.
            </h2>
            <p className="text-lg text-[#9ba3bf] max-w-2xl mx-auto">
              Built specifically for the prep workflow — from game import to actionable insights, without the noise.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: "⚡", title: "Instant game import", desc: "Pull any opponent's games from Chess.com or Lichess by username. OTB games from Chess-Results by player name. Done in seconds.", highlight: true },
              { icon: "🧭", title: "Opening repertoire map", desc: "See exactly what your opponent plays as White and Black — move frequencies, win rates, and the specific lines they return to repeatedly.", highlight: true },
              { icon: "🎯", title: "Weakness detection", desc: "Identify the positions where their win rate drops, where they spend the most time, and where they deviate from theory.", highlight: true },
              { icon: "📋", title: "Prep summary cards", desc: "Get a clean, structured report you can actually use — not a wall of data, but clear recommendations for what to prepare." },
              { icon: "🔄", title: "Multi-platform coverage", desc: "Chess.com, Lichess, and OTB results in one place. Get the full picture of who you're facing, wherever they play." },
              { icon: "📈", title: "Trend analysis", desc: "See how their repertoire has evolved over time. Spot new openings they've been testing and lines they've quietly dropped." },
            ].map((f, i) => (
              <div key={f.title} className={`reveal reveal-delay-${(i % 3) + 1}`}>
                <FeatureCard icon={f.icon} title={f.title} description={f.desc} highlight={f.highlight} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12 reveal">
            <Link href="/features" className="inline-flex items-center gap-2 text-[#0074c5] hover:text-[#0ea5e9] font-semibold transition-colors">
              Explore all features <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS TEASER ──────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-3">How it works</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f4ff] mb-6 leading-tight">
                Prep in three steps. Seriously, just three.
              </h2>
              <div className="space-y-8">
                {[
                  { n: 1, title: "Enter your opponent", body: "Type their Chess.com or Lichess username, or search for them on Chess-Results for OTB events." },
                  { n: 2, title: "We analyse their games", body: "Mbaku fetches their recent games and runs opening analysis — surfacing patterns, frequencies, and deviations." },
                  { n: 3, title: "Get your prep report", body: "A clear summary of their repertoire, key weaknesses, and what you should prepare. In seconds, not hours." },
                ].map((step) => (
                  <div key={step.n} className="flex gap-5">
                    <div className="w-10 h-10 rounded-full bg-[#0074c5] flex items-center justify-center text-white font-bold flex-shrink-0 shadow-[0_0_16px_#0074c540]">
                      {step.n}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#f0f4ff] mb-1">{step.title}</h3>
                      <p className="text-sm text-[#9ba3bf] leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/how-it-works" className="inline-flex items-center gap-2 border border-[#2e2e55] hover:border-[#0074c5] text-[#f0f4ff] font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:bg-[#0074c510]">
                  Full walkthrough <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 reveal reveal-delay-2">
              {[
                { stat: "< 10s", label: "Average prep time" },
                { stat: "3", label: "Platforms supported" },
                { stat: "100%", label: "Online — no install" },
                { stat: "∞", label: "Opponents to scout" },
              ].map((item) => (
                <div key={item.label} className="bg-[#1c1c32] border border-[#252540] rounded-xl p-6 text-center hover:border-[#0074c540] transition-colors">
                  <p className="text-3xl font-bold text-[#0074c5] mb-1">{item.stat}</p>
                  <p className="text-sm text-[#9ba3bf]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL PLACEHOLDER ──────────────────────── */}
      <section className="py-20 bg-[#161627]" aria-label="Testimonials">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5c6478] mb-2">What players say</p>
            <h2 className="text-2xl font-bold text-[#f0f4ff]">Players who prep win more. It&apos;s that simple.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { quote: "I spent 20 minutes with Mbaku before my tournament game and knew exactly which line to avoid. Won in 30 moves.", name: "Tournament player", detail: "1900 FIDE" },
              { quote: "This is what I've been doing manually for years — but in 10 seconds. The opening breakdown is exactly what I needed.", name: "Club team captain", detail: "Chess.com 1700" },
              { quote: "My coach used to spend an hour prepping me for each opponent. Now we use the extra hour to actually drill the lines.", name: "Junior player", detail: "U18 National" },
            ].map((t, i) => (
              <figure key={i} className={`reveal reveal-delay-${i + 1} bg-[#1c1c32] border border-[#252540] rounded-xl p-6`}>
                <blockquote>
                  <p className="text-sm text-[#9ba3bf] leading-relaxed italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0074c5] flex items-center justify-center text-white text-xs font-bold" aria-hidden="true">♟</div>
                  <div>
                    <p className="text-sm font-semibold text-[#f0f4ff]">{t.name}</p>
                    <p className="text-xs text-[#5c6478]">{t.detail}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG PREVIEWS ────────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12 reveal">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-2">Learn</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#f0f4ff]">Get better at prep</h2>
            </div>
            <Link href="/blog/how-to-prepare-for-a-chess-opponent" className="hidden sm:flex items-center gap-1 text-sm text-[#0074c5] hover:text-[#0ea5e9] font-semibold transition-colors" aria-label="View all blog posts">
              All posts <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BLOG_POSTS.map((post, i) => (
              <div key={post.slug} className={`reveal reveal-delay-${i + 1}`}>
                <BlogCard {...post} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ──────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-[#0074c5] relative overflow-hidden">
        <div className="absolute inset-0 chess-grid opacity-20" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-5xl mb-6 block" aria-hidden="true">♞</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Your opponent has patterns. <br className="hidden sm:block" />Find them.
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
            Stop walking into games blind. Mbaku Preparatory gives you the intelligence to prepare like a professional — in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={APP_SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#f0f4ff] text-[#0074c5] font-bold px-8 py-4 rounded-lg transition-all duration-200 hover:shadow-xl text-base">
              Start preparing free →
            </a>
            <Link href="/how-it-works" className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 text-base">
              See how it works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
