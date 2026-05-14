export interface PlanFeature {
  key: string;
  label_en: string;
  label_vi: string;
}

export interface PlanLimits {
  daily_searches: number;
  daily_actions: number;
}

export interface Plan {
  id: string;
  price_stars: number;
  duration_months: number | null;
  limits: PlanLimits | null;
  features: PlanFeature[];
}

export interface LandingData {
  bot: {
    username: string;
    url: string;
    qr_code: string;
  };
  stats: {
    total_users: number;
    premium_users: number;
    total_searches: number;
    notifications_sent: number;
  };
  plans: Plan[];
}
