import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";
import { APP_SIGNUP_URL } from "@/lib/constants";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = buildMetadata({
  title: "FAQ — Frequently Asked Questions",
  description:
    "Answers to common questions about Mbaku Preparatory: supported platforms, data accuracy, game imports, opening analysis, and how the prep reports work.",
  path: "/faq",
});

const FAQS = [
  {
    question: "Which chess platforms does Mbaku Preparatory support?",
    answer:
      "Mbaku Preparatory currently supports Chess.com, Lichess, and Chess-Results (for over-the-board / OTB tournament games). You can search by username on Chess.com and Lichess, or by player name for Chess-Results. We're working on adding support for additional platforms.",
  },
  {
    question: "How many games does Mbaku analyse per opponent?",
    answer:
      "By default, Mbaku analyses your opponent's most recent games from each connected platform — typically up to 500 games per platform, or all available games for players with smaller histories. You can adjust the analysis window in the settings to focus on more recent games or a specific time period.",
  },
  {
    question: "How accurate is the opening analysis?",
    answer:
      "The opening analysis is based on your opponent's actual game history, not engine-evaluated assessments. We use an ECO-classified opening database to categorise moves and build the repertoire tree. The accuracy depends on the quality and volume of games available — players with 200+ games in a time control will yield much more reliable patterns than those with 10–20 games.",
  },
  {
    question: "Can I use Mbaku for OTB tournament preparation?",
    answer:
      "Yes. If your opponent has a Chess-Results profile — common for players who compete in rated OTB events — you can import their OTB game history. This is especially useful when preparing for opponents whose online games don't reflect their classical OTB repertoire. Where available, we also pull PGN data from tournament databases.",
  },
  {
    question: "What time controls are included in the analysis?",
    answer:
      "By default, we include classical, rapid, and blitz games. Bullet games (under 3 minutes) are excluded from the default analysis since the opening choices in very fast games are often less representative of a player's prepared repertoire. You can toggle bullet inclusion in the settings if needed.",
  },
  {
    question: "How long does it take to generate a prep report?",
    answer:
      "Most reports are ready in under 10 seconds. For players with very large game histories (1000+ games across multiple platforms), it may take up to 30 seconds. The analysis runs server-side so you can stay on the page or navigate away and return.",
  },
  {
    question: "Can I prepare for opponents who play anonymously or under different usernames?",
    answer:
      "If you know multiple usernames for the same player across different platforms, you can enter all of them and Mbaku will merge the analysis. There's no automatic de-anonymisation — we work with the usernames and names you provide.",
  },
  {
    question: "Does Mbaku Preparatory give engine evaluations or suggest specific moves?",
    answer:
      "Mbaku focuses on opponent-specific preparation rather than general engine analysis. We show you what your opponent plays, how often, and where they tend to go wrong — then recommend preparation directions based on that data. We don't replace a full opening trainer or engine analysis tool, but we tell you exactly what to study.",
  },
  {
    question: "Can I share my prep report with a coach or teammate?",
    answer:
      "Yes. Prep reports can be exported and shared. You can copy a link to the report, download it as a PDF, or export the raw opening data. This makes it easy to walk through prep with a coach or share preparation within a team.",
  },
  {
    question: "Is there a limit to how many opponents I can prepare for?",
    answer:
      "This depends on your account plan. Free accounts can generate a set number of prep reports per month. There's no limit on the number of opponents you can save or review once a report has been generated.",
  },
  {
    question: "Is my data private?",
    answer:
      "Your prep reports and account data are private to you. We access opponent game data only through official platform APIs (Chess.com, Lichess) and public databases (Chess-Results), which only expose publicly available game records. We don't sell or share your usage data.",
  },
  {
    question: "How do I get started?",
    answer:
      "Create a free account, enter your opponent's username, and you'll have a prep report in seconds. No credit card required to start. You can try Mbaku on your next upcoming game right now.",
  },
];

const schema = faqSchema(FAQS);

export default function FAQPage() {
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
            FAQ
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#f0f4ff] leading-tight mb-5">
            Questions answered.{" "}
            <span className="text-[#0074c5]">Honestly.</span>
          </h1>
          <p className="text-xl text-[#9ba3bf] leading-relaxed">
            Everything you need to know about Mbaku Preparatory — platforms,
            accuracy, how the analysis works, and what you get.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={FAQS} />

          <div className="mt-14 text-center bg-[#1c1c32] border border-[#252540] rounded-2xl p-8">
            <span className="text-3xl mb-3 block" aria-hidden="true">♟</span>
            <h2 className="text-xl font-bold text-[#f0f4ff] mb-2">
              Still have a question?
            </h2>
            <p className="text-[#9ba3bf] mb-6 text-sm">
              Our team is happy to help. Send us a message and we&apos;ll get back to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#0074c5] hover:bg-[#0ea5e9] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200"
              >
                Contact us →
              </Link>
              <a
                href={APP_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#2e2e55] hover:border-[#0074c5] text-[#f0f4ff] font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:bg-[#0074c510]"
              >
                Try it free
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
