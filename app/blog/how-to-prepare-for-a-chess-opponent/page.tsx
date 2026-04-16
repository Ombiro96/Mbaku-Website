import type { Metadata } from "next";
import Link from "next/link";
import { buildArticleMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";
import { APP_SIGNUP_URL } from "@/lib/constants";

const POST = {
  title: "How to Prepare for a Chess Opponent",
  description:
    "A practical, step-by-step guide to scouting your next opponent and building an effective preparation plan before you sit down at the board.",
  date: "2026-04-10",
  path: "/blog/how-to-prepare-for-a-chess-opponent",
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

export default function BlogPost1() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article aria-label={POST.title}>
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 text-xs text-[#5c6478] mb-4">
            <Link href="/" className="hover:text-[#9ba3bf] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Blog</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#9ba3bf]">Opponent preparation</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-3">
            Opponent preparation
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
            <span>7 min read</span>
            <span aria-hidden="true">·</span>
            <span>Mbaku Preparatory</span>
          </div>
        </header>

        {/* Body */}
        <div className="prose-chess">
          <p>
            Most chess players approach tournament preparation the same way: they review their own games, practice
            opening lines they already know, and hope for the best when the pairings come out. Then they discover
            their opponent in round three plays the Grünfeld — a variation they haven't touched in two years —
            and suddenly they're improvising from move eight.
          </p>
          <p>
            Opponent-specific preparation changes this. Instead of hoping your preparation matches what your opponent
            plays, you study what they <em>actually</em> play and build a targeted plan around it. This guide walks
            you through how to do that effectively.
          </p>

          <h2>Why opponent preparation works</h2>
          <p>
            Chess at any competitive level is partly a battle of preparation. When you know your opponent is going
            to play 1.e4 and favour the Ruy López, you can study the Berlin endgame, work on the specific positions
            that arise, and walk into the game with a clear plan. When they don't know what you're going to play
            in response, that asymmetry is a real, exploitable edge.
          </p>
          <p>
            This isn't just a professional-level advantage. Club players, junior players, and casual tournament
            competitors can all benefit from even basic opponent research. A one-hour prep session can eliminate
            surprises and put you in psychologically familiar territory from move one.
          </p>

          <h2>Step 1: Find their games</h2>
          <p>
            The first step is gathering data. Most players who compete in rated games have an online presence
            on Chess.com or Lichess, or an OTB record on Chess-Results. Your opponent probably has a combination
            of all three.
          </p>
          <ul>
            <li><strong>Chess.com:</strong> Search by username. Public game archives go back years and cover all time controls.</li>
            <li><strong>Lichess:</strong> All games are public. The API makes it easy to export and analyse in bulk.</li>
            <li><strong>Chess-Results:</strong> The database for OTB tournament results. Search by player name and nationality.</li>
          </ul>
          <p>
            Tools like <Link href="/">Mbaku Preparatory</Link> automate this step — enter a username and we fetch
            the game history across all platforms and run the analysis. But even doing it manually, gathering
            30–50 of your opponent's recent games gives you a reasonable starting sample.
          </p>
          <p>
            For time controls: prioritise classical games if you're preparing for a classical game. Rapid is a
            reasonable secondary source. Blitz and bullet games are less representative of considered opening
            preparation and are best treated as supplementary data.
          </p>

          <h2>Step 2: Identify their opening repertoire</h2>
          <p>
            Once you have the games, you want to identify patterns. Start with the basics:
          </p>
          <ul>
            <li>What do they play as White? (1.e4, 1.d4, 1.Nf3, other?)</li>
            <li>What do they play against 1.e4? (Sicilian, 1…e5, French, Caro-Kann, other?)</li>
            <li>What do they play against 1.d4? (KID, Nimzo, QGD, QGA, other?)</li>
            <li>Are they consistent, or do they mix up?</li>
          </ul>
          <p>
            Look for their favourite lines within each opening. A player who consistently plays the Sicilian
            Najdorf, for example, probably has well-prepared lines in the main theoretical variations. But even
            within a main line, every player has specific sub-variations they return to. The question is which
            move on which move number they diverge from the main trunk.
          </p>

          <h3>Frequency vs. results</h3>
          <p>
            Two metrics matter here: how often they play a line (frequency) and how well they do in it
            (win rate). A line they play frequently but lose often is a potential target. A line they play
            rarely but win consistently when they do might be a pet line worth respecting.
          </p>

          <h2>Step 3: Find their weaknesses</h2>
          <p>
            Every player has positions they don't handle well. Finding those positions is the high-value part
            of preparation. Look for:
          </p>
          <ul>
            <li>Lines where their win rate drops significantly below average</li>
            <li>Positions that require precise calculation or complex endgame technique — styles they might not favour</li>
            <li>Opening deviations: where does their preparation end and improvisation begin?</li>
            <li>Time pressure patterns: do they struggle when the clock is tight?</li>
          </ul>
          <p>
            The deviation point — the move where they leave main theory — is often the most useful piece
            of information. If you know that in the Ruy López they play the standard moves until move 14
            and then consistently deviate with a slightly inaccurate knight retreat, you can study the
            positions that arise from that move and understand them better than your opponent does.
          </p>

          <h2>Step 4: Choose what to prepare</h2>
          <p>
            Here's the practical question: you've done the research, now what do you prepare?
          </p>
          <p>
            The goal isn't to prepare a novelty or a deep theoretical refutation (unless you're playing at
            the GM level). The goal is to play into positions you've studied and they probably haven't.
            This usually means:
          </p>
          <ul>
            <li>Choosing an opening that steers the game into their weaker results</li>
            <li>Preparing the specific middlegame positions that arise from that line</li>
            <li>Understanding the endgame structures that commonly emerge</li>
          </ul>
          <p>
            If your opponent scores poorly in sharp tactical positions, look for lines that lead there.
            If they struggle in endgames, steer toward simplifications. This is high-level thinking but
            applies at all levels — match your preparation to their weaknesses.
          </p>

          <h2>Step 5: Drill the lines</h2>
          <p>
            Reading about preparation isn't enough — you need to play through the lines until they feel natural.
            Use a board or an analysis tool to walk through the specific variations your opponent plays.
            Understand the ideas, the critical moments, and the positions that matter.
          </p>
          <p>
            Don't try to memorise everything. You want to understand the key positions deeply enough that
            you can navigate them confidently even if you can't remember every move. Study the plans and
            the ideas, not just the moves.
          </p>

          <h2>How much time does this take?</h2>
          <p>
            A meaningful prep session for a club-level opponent takes 1–2 hours of focused work.
            If you have tools that automate the game import and opening analysis — like{" "}
            <Link href="/features">Mbaku Preparatory</Link> — you can cut the research phase to minutes
            and spend most of your prep time actually studying the positions.
          </p>
          <p>
            For a tournament with multiple rounds, prioritise your preparation for the higher-rated
            opponents or those you're most likely to face in later rounds. It's better to prepare deeply
            for one opponent than superficially for five.
          </p>

          <h2>Conclusion</h2>
          <p>
            Opponent preparation is one of the highest-leverage activities in competitive chess. It's the
            difference between walking into a game with a plan and walking in blind. With the right tools
            and a clear process, you can do it effectively even with limited preparation time.
          </p>
          <p>
            Start with their games. Understand their repertoire. Find their weaknesses. Prepare targeted
            lines. Drill until you're comfortable. Then play with confidence.
          </p>

          {/* Internal links */}
          <div className="mt-10 pt-8 border-t border-[#252540] space-y-3 not-prose">
            <p className="text-sm text-[#5c6478]">Continue reading:</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/blog/how-to-analyze-opponent-openings" className="text-sm text-[#0074c5] hover:text-[#0ea5e9] underline underline-offset-4 transition-colors">
                How to Analyse Opponent Openings →
              </Link>
              <Link href="/how-it-works" className="text-sm text-[#0074c5] hover:text-[#0ea5e9] underline underline-offset-4 transition-colors">
                How Mbaku Preparatory works →
              </Link>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 bg-[#0074c510] border border-[#0074c530] rounded-xl p-6 not-prose">
            <h3 className="font-bold text-[#f0f4ff] mb-2">
              Put this into practice immediately.
            </h3>
            <p className="text-sm text-[#9ba3bf] mb-4">
              Use Mbaku Preparatory to import your next opponent&apos;s games and get a complete
              opening analysis and prep report in seconds.
            </p>
            <a
              href={APP_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0074c5] hover:bg-[#0ea5e9] text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-200"
            >
              Start preparing free →
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
