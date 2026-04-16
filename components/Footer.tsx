import Link from "next/link";
import { SITE_NAME, APP_SIGNUP_URL, BLOG_POSTS } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a14] border-t border-[#252540]" role="contentinfo">
      {/* Chess divider */}
      <div className="flex items-center justify-center py-6 opacity-20" aria-hidden="true">
        <span className="text-xl">♔</span>
        <div className="flex mx-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 ${i % 2 === 0 ? "bg-[#0074c5]" : "bg-transparent border border-[#0074c5]"}`}
            />
          ))}
        </div>
        <span className="text-xl">♔</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group" aria-label={`${SITE_NAME} home`}>
              <span className="text-2xl" aria-hidden="true">♞</span>
              <span className="font-bold text-[#f0f4ff] group-hover:text-[#0ea5e9] transition-colors">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-sm text-[#5c6478] leading-relaxed">
              Prepare for your next chess opponent in minutes. Stop guessing. Start preparing.
            </p>
            <a
              href={APP_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm font-semibold text-[#0074c5] hover:text-[#0ea5e9] transition-colors"
            >
              Get started free →
            </a>
          </div>

          {/* Product */}
          <nav aria-label="Product links">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#5c6478] mb-4">
              Product
            </h3>
            <ul className="space-y-2.5" role="list">
              {[
                { href: "/features", label: "Features" },
                { href: "/how-it-works", label: "How It Works" },
                { href: "/faq", label: "FAQ" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Blog */}
          <nav aria-label="Blog links">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#5c6478] mb-4">
              Learn
            </h3>
            <ul className="space-y-2.5" role="list">
              {BLOG_POSTS.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors leading-snug"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* App links */}
          <nav aria-label="Account links">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#5c6478] mb-4">
              Account
            </h3>
            <ul className="space-y-2.5" role="list">
              <li>
                <a
                  href="https://mbaku-preparatory.vercel.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors"
                >
                  Log in
                </a>
              </li>
              <li>
                <a
                  href="https://mbaku-preparatory.vercel.app/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors"
                >
                  Sign up free
                </a>
              </li>
            </ul>

            <div className="mt-8">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#5c6478] mb-3">
                Supported platforms
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Chess.com", "Lichess", "Chess-Results"].map((p) => (
                  <span
                    key={p}
                    className="text-xs text-[#9ba3bf] bg-[#161627] border border-[#252540] px-2.5 py-1 rounded-full"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#252540] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#5c6478]">
            © {currentYear} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-[#5c6478]">
            Built for serious players.{" "}
            <span className="text-[#0074c5]">♟</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
