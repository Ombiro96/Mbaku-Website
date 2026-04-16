export const SITE_NAME = "Mbaku Preparatory";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mbakuprep.com";
export const SITE_DESCRIPTION =
  "Prepare for your next chess opponent in minutes. Import their games from Chess.com, Lichess, or Chess-Results and get a deep opening analysis instantly.";
export const SITE_TAGLINE = "Know what your opponent plays. Before they play it.";

export const APP_LOGIN_URL = "https://mbaku-preparatory.vercel.app/login";
export const APP_SIGNUP_URL = "https://mbaku-preparatory.vercel.app/signup";

export const TWITTER_HANDLE = "@mbakuprep";

export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog/how-to-prepare-for-a-chess-opponent", label: "Blog" },
];

export const BLOG_POSTS = [
  {
    slug: "how-to-prepare-for-a-chess-opponent",
    title: "How to Prepare for a Chess Opponent",
    description:
      "A practical, step-by-step guide to scouting your next opponent and building an effective preparation plan before you sit down at the board.",
    date: "2026-04-10",
    readTime: "7 min read",
  },
  {
    slug: "how-to-analyze-opponent-openings",
    title: "How to Analyse Your Opponent's Opening Tendencies",
    description:
      "Learn how to identify patterns in an opponent's opening repertoire so you can steer the game into territory you've prepared.",
    date: "2026-04-08",
    readTime: "6 min read",
  },
  {
    slug: "chess-opening-preparation-guide",
    title: "The Complete Chess Opening Preparation Guide",
    description:
      "Everything you need to know about building a solid opening repertoire — from choosing your openings to drilling lines and preparing for specific opponents.",
    date: "2026-04-05",
    readTime: "8 min read",
  },
];
