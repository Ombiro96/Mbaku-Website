import type { Metadata } from "next";
import Link from "next/link";
import { buildArticleMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";
import { APP_SIGNUP_URL } from "@/lib/constants";

const POST = {
  title: "How to Analyse Your Opponent's Opening Tendencies",
  description:
    "Learn how to identify patterns in an opponent's opening repertoire so you can steer the game into territory you've prepared.",
  date: "2026-04-08",
  path: "/blog/how-to-analyze-opponent-openings",
};

export const metadata: Metadata = buildArticleMetadata({
  title: POST.title,
  description: POST.description,
  path: POST.path,
  datePublished: POST.date,
});

const schema = articleSchema({
  title: POST.title,
  description: POST.description,
  path: POST.path,
  datePublished: POST.date,
});

export default function BlogPost2() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article aria-label={POST.title}>
        <header className="mb-10">
          <div className="flex items-center gap-3 text-xs text-[#5c6478] mb-4">
            <Link href="/" className="hover:text-[#9ba3bf] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Blog</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#9ba3bf]">Opening analysis</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-3">
            Opening analysis
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f0f4ff] leading-tight mb-5">
            {POST.title}
          </h1>
          <p className="text-lg text-[#9ba3bf] leading-relaxed mb-6">
            {POST.description}
          </p>
          <div className="flex items-center gap-4 text-xs text-[#5c6478] pb-6 border-b border-[#252540]">
            <time dateTime={POST.date}>
              {new Date(POST.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </time>
            <span aria-hidden="true">·</span>
            <span>6 min read</span>
            <span aria-hidden="true">·</span>
            <span>Mbaku Preparatory</span>
          </div>
        </header>

        <div className="prose-chess">
          <p>
            Knowing that your opponent "plays the Sicilian" isn't preparation — it's a starting point.
            The Sicilian has dozens of main variations, hundreds of sub-variations, and virtually every
            serious player has a specific slice of it they know deeply and a much larger portion they're
            improvising in. The question isn't what opening they play — it's which exact lines within
            that opening they've actually prepared.
          </p>
          <p>
            Analysing opening tendencies is the process of narrowing from "they play the Sicilian" all
            the way down to "they specifically go into the Najdorf with 6…e5, typically reach this
            position, and their win rate drops after Black's 14th move." That level of precision
            is what turns generic preparation into targeted preparation.
          </p>

          <h2>What you're looking for</h2>
          <p>
            When analysing an opponent's opening tendencies, there are four things that matter most:
          </p>

          <h3>1. First-move choice and system selection</h3>
          <p>
            The most basic level: what do they play as White, and what are their main defences as Black?
            Most players are fairly consistent at this level. An e4 player rarely switches to d4 for no reason,
            and a Sicilian player rarely abandons it cold.
          </p>
          <p>
            Look for secondary preferences too. A player who mainly plays 1.e4 might switch to 1.d4 against
            certain opponents, or have a completely different Black repertoire depending on what White plays.
            Note all of these.
          </p>

          <h3>2. Sub-variation selection</h3>
          <p>
            This is where preparation gets useful. Within a main line opening, every player has preferred
            sub-variations. A Ruy López player might consistently choose the Closed variation and head for
            Breyer or Chigorin setups. A King's Indian player might always choose the Classical variation
            and avoid the Sämisch.
          </p>
          <p>
            You want to identify the specific branches they take at each decision point. This requires going
            through enough games to see the patterns — usually 20–50 games gives a reliable picture for the
            lines they play regularly.
          </p>

          <h3>3. Deviation points from main theory</h3>
          <p>
            One of the most actionable pieces of information in opponent analysis is the move where they
            leave well-known theory. This is often where their preparation ends and where they start
            spending more time on the clock or making less accurate decisions.
          </p>
          <p>
            If you see that in a given line they always play the standard moves up to move 12 and then
            consistently choose a slightly passive move on move 13, that move is probably the edge of
            their preparation. The positions after move 13 are where you want to be deeply familiar —
            and where they're likely to be less comfortable.
          </p>

          <h3>4. Results by line and position type</h3>
          <p>
            Win rates tell you a lot. A player who plays the Grünfeld frequently but wins only 35% of those
            games (as Black) is probably playing it out of habit or stubbornness rather than confidence.
            Their results in sharp tactical lines versus strategic positional lines can tell you which type
            of game favours you.
          </p>
          <p>
            Cross-reference this with game length: short decisive games often indicate a position getting
            out of hand quickly. Long draws might suggest solid but limited preparation.
          </p>

          <h2>How to actually do the analysis</h2>

          <h3>Manual analysis</h3>
          <p>
            If you're doing this by hand, download a PGN collection of your opponent's games and load them
            into a chess database program. Sort by ECO code to group openings, then filter by time control
            and review the games as a batch. Look for the split points — where do the games diverge, and
            which branches appear most often?
          </p>
          <p>
            This is time-consuming but gives you a deep, hands-on feel for how they play. If you have
            2–3 hours before an important game, this is a solid approach.
          </p>

          <h3>Automated analysis</h3>
          <p>
            Tools like <Link href="/">Mbaku Preparatory</Link> automate the analysis. You input the
            username, and the tool fetches the games, builds an opening tree, calculates frequencies
            and win rates, and surfaces the deviation points and weak spots for you. What takes hours
            manually takes seconds automatically.
          </p>
          <p>
            The output is a structured repertoire breakdown: what they play as White, what they play
            as Black, sub-variation frequencies, and win rate overlays. See our{" "}
            <Link href="/features">full features breakdown</Link> for how this works in detail.
          </p>

          <h2>Interpreting the data</h2>
          <p>
            Raw data needs interpretation. Here are common patterns and what they mean:
          </p>
          <ul>
            <li>
              <strong>High frequency, low win rate:</strong> They play this line often but don't score well.
              This is a clear target — they probably keep playing it out of habit but haven't studied it deeply.
            </li>
            <li>
              <strong>Low frequency, high win rate:</strong> A pet line or surprise weapon. They pull this out
              selectively and score well when they do. Respect this line and be prepared to face it.
            </li>
            <li>
              <strong>Consistent through move 14, variable after:</strong> Their preparation ends around move 14.
              Study the positions that arise on move 15+ deeply.
            </li>
            <li>
              <strong>Different results with White vs. Black:</strong> An asymmetric player who controls well
              with White but plays reactively with Black, or vice versa. Choose your colour preference accordingly.
            </li>
          </ul>

          <h2>Turning analysis into a plan</h2>
          <p>
            The final step is deciding what to actually play. Your goal is to steer the game toward positions
            where your opponent has:
          </p>
          <ol>
            <li>Weak historical results</li>
            <li>Limited preparation depth (they reach these positions infrequently)</li>
            <li>Position types that don't suit their natural style</li>
          </ol>
          <p>
            Once you've identified those positions, prepare them thoroughly on your side. Work through the
            key plans, the critical moments, and the most likely continuations. You want to be the expert
            in the room when that position arrives.
          </p>
          <p>
            For a practical walk-through of how to prepare once you have the analysis, see our guide on{" "}
            <Link href="/blog/how-to-prepare-for-a-chess-opponent">how to prepare for a chess opponent</Link>.
          </p>

          <h2>A note on sample size</h2>
          <p>
            Opening tendency analysis is most reliable with larger samples. With 10 games, you might observe
            a pattern that disappears with 50 games. With 100+ games, the patterns are much more stable.
          </p>
          <p>
            For players who are very active online (1000+ rated games), the data is highly reliable.
            For players who only have 30–50 games available, treat the patterns as indicative rather than
            definitive — use the analysis to inform your preparation but remain flexible.
          </p>

          <h2>Conclusion</h2>
          <p>
            Analysing opponent openings is a learnable skill. The core process is straightforward: get
            the games, identify the patterns, find the weaknesses, and use that information to build
            a targeted prep plan. With the right tools, this can be done in minutes rather than hours.
          </p>
          <p>
            The players who consistently show up prepared aren't lucky — they have a process. Now you do too.
          </p>

          <div className="mt-10 pt-8 border-t border-[#252540] space-y-3 not-prose">
            <p className="text-sm text-[#5c6478]">Continue reading:</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/blog/chess-opening-preparation-guide" className="text-sm text-[#0074c5] hover:text-[#0ea5e9] underline underline-offset-4 transition-colors">
                Complete Opening Preparation Guide →
              </Link>
              <Link href="/how-it-works" className="text-sm text-[#0074c5] hover:text-[#0ea5e9] underline underline-offset-4 transition-colors">
                See how Mbaku works →
              </Link>
            </div>
          </div>

          <div className="mt-10 bg-[#0074c510] border border-[#0074c530] rounded-xl p-6 not-prose">
            <h3 className="font-bold text-[#f0f4ff] mb-2">
              Stop guessing what they play.
            </h3>
            <p className="text-sm text-[#9ba3bf] mb-4">
              Mbaku Preparatory analyses your opponent&apos;s full game history and produces a clear
              repertoire breakdown in seconds. No manual work required.
            </p>
            <a
              href={APP_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0074c5] hover:bg-[#0ea5e9] text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-200"
            >
              Try it free →
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
