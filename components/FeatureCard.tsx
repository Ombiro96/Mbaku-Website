interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export default function FeatureCard({
  icon,
  title,
  description,
  highlight = false,
}: FeatureCardProps) {
  return (
    <article
      className={`group relative p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
        highlight
          ? "bg-[#0074c510] border-[#0074c540] hover:border-[#0074c5] hover:shadow-[0_0_30px_#0074c520]"
          : "bg-[#1c1c32] border-[#252540] hover:border-[#2e2e55] hover:shadow-xl"
      }`}
    >
      <div
        className={`text-3xl mb-4 w-12 h-12 flex items-center justify-center rounded-lg ${
          highlight ? "bg-[#0074c520]" : "bg-[#252540]"
        }`}
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-[#f0f4ff] mb-2">{title}</h3>
      <p className="text-sm text-[#9ba3bf] leading-relaxed">{description}</p>
      {highlight && (
        <div className="absolute top-4 right-4">
          <span className="text-xs font-semibold text-[#0074c5] bg-[#0074c520] px-2 py-0.5 rounded-full">
            Core
          </span>
        </div>
      )}
    </article>
  );
}
