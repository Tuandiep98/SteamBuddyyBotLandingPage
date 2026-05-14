export interface Translations {
  nav: {
    features: string;
    howItWorks: string;
    pricing: string;
    faq: string;
    openTelegram: string;
  };
  hero: {
    badge: string;
    headline2: string;
    description: string;
    btnPrimary: string;
    btnSecondary: string;
    statUsers: string;
    statSearches: string;
    statOnline: string;
  };
  features: {
    label: string;
    heading: string;
    sub: string;
    items: { title: string; desc: string }[];
  };
  highlights: {
    items: { title: string; desc: string }[];
  };
  howItWorks: {
    label: string;
    heading: string;
    steps: { title: string; desc: string }[];
    btn: string;
  };
  pricing: {
    label: string;
    heading: string;
    sub: string;
    free: {
      name: string;
      period: string;
      sub: string;
      btn: string;
      features: string[];
    };
    premium: {
      name: string;
      period: string;
      sub: string;
      btn: string;
      badge: string;
      features: string[];
    };
  };
  faq: {
    label: string;
    heading: string;
    items: { q: string; a: string }[];
  };
  cta: { heading: string; sub: string; btn: string; scanQr: string };
  footer: { privacy: string };
}
