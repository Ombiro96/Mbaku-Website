"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { SITE_NAME, NAV_LINKS, APP_LOGIN_URL, APP_SIGNUP_URL } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0f0f1a]/95 backdrop-blur-md border-b border-[#252540]"
          : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-label={`${SITE_NAME} home`}
        >
          <span className="text-2xl" aria-hidden="true">♞</span>
          <span className="font-bold text-lg text-[#f0f4ff] group-hover:text-[#0ea5e9] transition-colors">
            {SITE_NAME}
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-6" role="list">
          {NAV_LINKS.map((link) => (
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

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={APP_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors px-3 py-1.5"
          >
            Log in
          </a>
          <a
            href={APP_SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold bg-[#0074c5] hover:bg-[#0ea5e9] text-white px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-[0_0_20px_#0074c540]"
          >
            Get started free
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            aria-hidden="true"
          >
            {menuOpen ? (
              <>
                <line x1="3" y1="3" x2="19" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="19" y1="3" x2="3" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#161627] border-b border-[#252540] px-4 pb-4">
          <ul className="flex flex-col gap-1 pt-2" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2.5 text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 border-t border-[#252540] mt-2">
              <a
                href={APP_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 text-[#9ba3bf] hover:text-[#f0f4ff] transition-colors"
              >
                Log in
              </a>
            </li>
            <li>
              <a
                href={APP_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 font-semibold text-[#0ea5e9]"
              >
                Get started free →
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
