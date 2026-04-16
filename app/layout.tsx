import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { defaultMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: {
    default: `${SITE_NAME} — Prepare for Your Next Chess Opponent`,
    template: `%s | ${SITE_NAME}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#0f0f1a" />
      </head>
      <body className="bg-[#0f0f1a] text-[#f0f4ff] antialiased">
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />

        {/* Scroll reveal — lightweight IntersectionObserver */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var o=new IntersectionObserver(function(e){e.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});function r(){document.querySelectorAll('.reveal').forEach(function(el){o.observe(el)})}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',r)}else{r()}})()`,
          }}
        />
      </body>
    </html>
  );
}
