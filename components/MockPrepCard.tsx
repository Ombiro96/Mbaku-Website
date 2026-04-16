export default function MockPrepCard() {
  return (
    <div
      className="relative max-w-md mx-auto animate-float"
      role="img"
      aria-label="Example preparation summary card showing opponent analysis"
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-2xl bg-[#0074c5] opacity-10 blur-2xl scale-110"
        aria-hidden="true"
      />

      {/* Card */}
      <div className="relative bg-[#161627] border border-[#2e2e55] rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-[#0074c5] px-5 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Prep Report
            </p>
            <p className="text-lg font-bold text-white">vs. Magnus_Fan_99</p>
          </div>
          <span className="text-3xl" aria-hidden="true">♟</span>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Source tags */}
          <div className="flex gap-2">
            {["Chess.com", "Lichess"].map((src) => (
              <span
                key={src}
                className="text-xs text-[#9ba3bf] border border-[#252540] bg-[#1c1c32] px-2.5 py-1 rounded-full"
              >
                {src}
              </span>
            ))}
            <span className="text-xs text-[#0ea5e9] bg-[#0074c510] border border-[#0074c540] px-2.5 py-1 rounded-full">
              83 games
            </span>
          </div>

          {/* Top openings */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5c6478] mb-2">
              White repertoire
            </p>
            <div className="space-y-2">
              {[
                { name: "1.e4 → Ruy López", pct: 62, score: "54% WR" },
                { name: "1.e4 → Italian Game", pct: 28, score: "48% WR" },
                { name: "1.d4 → QGD", pct: 10, score: "60% WR" },
              ].map((line) => (
                <div key={line.name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#9ba3bf]">{line.name}</span>
                    <span className="text-[#5c6478]">{line.score}</span>
                  </div>
                  <div className="h-1.5 bg-[#252540] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0074c5] to-[#0ea5e9] rounded-full shimmer"
                      style={{ width: `${line.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key insight */}
          <div className="bg-[#f59e0b10] border border-[#f59e0b30] rounded-lg p-3">
            <div className="flex items-start gap-2">
              <span className="text-[#f59e0b] mt-0.5 flex-shrink-0" aria-hidden="true">⚡</span>
              <div>
                <p className="text-xs font-semibold text-[#f59e0b] mb-0.5">Key weakness</p>
                <p className="text-xs text-[#9ba3bf]">
                  Struggles in the Berlin endgame — 31% win rate after 4…Nf6
                </p>
              </div>
            </div>
          </div>

          {/* Recommendation */}
          <div className="bg-[#0074c510] border border-[#0074c530] rounded-lg p-3">
            <p className="text-xs font-semibold text-[#0ea5e9] mb-0.5">Recommended prep</p>
            <p className="text-xs text-[#9ba3bf]">
              Play the Berlin Defense — force the endgame and grind.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#252540] px-5 py-3 flex items-center justify-between">
          <p className="text-xs text-[#5c6478]">Generated in 8 seconds</p>
          <div className="flex gap-1" aria-hidden="true">
            <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            <p className="text-xs text-[#5c6478]">Live data</p>
          </div>
        </div>
      </div>
    </div>
  );
}
