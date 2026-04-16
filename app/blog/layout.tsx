import Link from "next/link";
import { BLOG_POSTS, APP_SIGNUP_URL } from "@/lib/constants";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pt-24">
      {/* Article content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12 py-12">
          {/* Main article */}
          <div className="lg:col-span-3">{children}</div>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6" aria-label="Blog sidebar">
            {/* CTA */}
            <div className="bg-[#0074c510] border border-[#0074c530] rounded-xl p-5 sticky top-24">
              <span className="text-2xl mb-3 block" aria-hidden="true">♞</span>
              <h3 className="font-bold text-[#f0f4ff] mb-2 text-sm">
                Ready to prepare smarter?
              </h3>
              <p className="text-xs text-[#9ba3bf] mb-4 leading-relaxed">
                Put this advice into practice. Import your next opponent&apos;s
                games and get a full prep report in seconds.
              </p>
              <a
                href={APP_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-[#0074c5] hover:bg-[#0ea5e9] text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-all duration-200"
              >
                Try Mbaku free →
              </a>
            </div>

            {/* Other posts */}
            <div className="bg-[#1c1c32] border border-[#252540] rounded-xl p-5">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#5c6478] mb-4">
                More articles
              </h3>
              <ul className="space-y-4" role="list">
                {BLOG_POSTS.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors leading-snug block"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Internal links */}
            <div className="bg-[#1c1c32] border border-[#252540] rounded-xl p-5">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#5c6478] mb-4">
                Explore
              </h3>
              <ul className="space-y-3" role="list">
                {[
                  { href: "/features", label: "Features" },
                  { href: "/how-it-works", label: "How it works" },
                  { href: "/faq", label: "FAQ" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-sm text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors"
                    >
                      <span className="text-[#0074c5]" aria-hidden="true">→</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
