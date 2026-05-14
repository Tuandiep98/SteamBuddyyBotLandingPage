import type { Translations } from "./types";

const en: Translations = {
  nav: {
    features: "Features",
    howItWorks: "How It Works",
    pricing: "Pricing",
    faq: "FAQ",
    openTelegram: "Open on Telegram",
  },
  hero: {
    badge: "Personal Game Assistant",
    headline2: "Right in Telegram",
    description:
      "Find games, track deals, get notified on price drops, and receive personalized game recommendations.",
    btnPrimary: "Start on Telegram",
    btnSecondary: "Explore Features",
    statUsers: "Users",
    statSearches: "Searches",
    statOnline: "Always On",
  },
  features: {
    label: "Features",
    heading: "Everything You Need for Steam",
    sub: "No browser needed, no login required — everything right inside Telegram.",
    items: [
      {
        title: "Smart Game Search",
        desc: "Search by name, genre, tag, or description. Accurate results straight from Steam's database.",
      },
      {
        title: "Sale Notifications",
        desc: "Get instant alerts when wishlisted games go on sale. Never miss a deal again.",
      },
      {
        title: "Personalized Picks",
        desc: "Game suggestions based on your taste and play history. Gets smarter the more you use it.",
      },
      {
        title: "Steam ID Stats",
        desc: "View account stats, playtime, and achievements for any public Steam ID.",
      },
      {
        title: "Random Game",
        desc: "Not sure what to play? Let Steam Buddy pick a random game that suits you.",
      },
      {
        title: "Community Top",
        desc: "See the most wishlisted games in the community, trending this week.",
      },
    ],
  },
  highlights: {
    items: [
      { title: "Fast", desc: "Game results in seconds" },
      { title: "Personalized", desc: "Recommendations tailored to your taste" },
      { title: "Completely Free", desc: "No fees, no ads" },
    ],
  },
  howItWorks: {
    label: "How It Works",
    heading: "Simple in 3 Steps",
    steps: [
      {
        title: "Open Telegram",
        desc: "Search for @SteamBuddyyBot on Telegram or click the button below.",
      },
      {
        title: "Hit Start",
        desc: "Start chatting with the bot. No sign-up, no account needed.",
      },
      {
        title: "Explore Games",
        desc: "Find games, check deals, get recommendations — all in one conversation.",
      },
    ],
    btn: "Try It Free →",
  },
  pricing: {
    label: "Pricing",
    heading: "Choose Your Plan",
    sub: "Start free, upgrade when you need more.",
    free: {
      name: "Free",
      period: "/month",
      sub: "Free forever",
      btn: "Get Started Free",
      features: [
        "20 game searches / day",
        "View Steam deals",
        "Random game",
        "Steam ID lookup",
        "Wishlist notifications",
        "Personalized picks",
        "Priority support",
      ],
    },
    premium: {
      name: "Premium",
      period: "/month",
      sub: "cancel anytime",
      btn: "Upgrade to Premium →",
      badge: "Most Popular",
      features: [
        "Unlimited searches",
        "View Steam deals",
        "Random game",
        "Steam ID lookup",
        "Wishlist price drop alerts",
        "Personalized game picks",
        "Priority support",
      ],
    },
  },
  faq: {
    label: "FAQ",
    heading: "Frequently Asked Questions",
    items: [
      {
        q: "Is Steam Buddy free?",
        a: "The Free plan is free forever. The Premium plan unlocks wishlist alerts, personalized picks, and unlimited searches.",
      },
      {
        q: "Do I need a Steam account?",
        a: "Not required. You can search games and browse deals without logging in. Some features like stats require a public Steam ID.",
      },
      {
        q: "Does the bot store my data?",
        a: "We only store your game preferences to personalize recommendations. No personal information or account data is stored.",
      },
      {
        q: "What platforms does the bot support?",
        a: "Telegram — iOS, Android, Desktop, and Web are all supported.",
      },
    ],
  },
  cta: {
    heading: "Ready to Explore Games?",
    sub: "Thousands of games are waiting. Start right in Telegram — free, no sign-up needed.",
    btn: "Open Steam Buddy on Telegram",
    scanQr: "Scan QR or tap the button below",
  },
  footer: {
    privacy: "Privacy Policy",
  },
};

export default en;
