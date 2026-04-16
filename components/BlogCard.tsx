import Link from "next/link";

interface BlogCardProps {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
}

export default function BlogCard({ slug, title, description, date, readTime }: BlogCardProps) {
  const formatted = new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group border border-[#252540] bg-[#1c1c32] rounded-xl p-6 hover:border-[#0074c5] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_#0074c515]">
      <div className="flex items-center gap-3 text-xs text-[#5c6478] mb-3">
        <time dateTime={date}>{formatted}</time>
        <span aria-hidden="true">·</span>
        <span>{readTime}</span>
      </div>
      <h3 className="text-lg font-semibold text-[#f0f4ff] mb-2 group-hover:text-[#0ea5e9] transition-colors leading-snug">
        <Link href={`/blog/${slug}`} className="stretched-link">
          {title}
        </Link>
      </h3>
      <p className="text-sm text-[#9ba3bf] leading-relaxed mb-4">{description}</p>
      <span className="text-xs font-semibold text-[#0074c5] group-hover:text-[#0ea5e9] transition-colors">
        Read article →
      </span>
    </article>
  );
}
