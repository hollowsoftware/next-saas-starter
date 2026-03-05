// Whitelabel config — edit this file to rebrand the entire app
export const brand = {
  name: "SaaSify",
  tagline: "Build your SaaS. Ship faster.",
  description:
    "The production-ready SaaS starter auth, billing, and dashboard out of the box.",
  logo: "/logo.svg",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  plans: [
    {
      id: "free",
      name: "Free",
      price: 0,
      description: "Perfect for getting started",
      features: ["Up to 3 projects", "Basic analytics", "Community support"],
      stripePriceId: null as null,
      popular: false,
    },
    {
      id: "pro",
      name: "Pro",
      price: 29,
      description: "For growing teams",
      features: [
        "Unlimited projects",
        "Advanced analytics",
        "Priority support",
        "Custom domain",
        "API access",
      ],
      stripePriceId: process.env.STRIPE_PRO_PRICE_ID ?? "",
      popular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 99,
      description: "For large organizations",
      features: [
        "Everything in Pro",
        "SSO / SAML",
        "99.9% SLA",
        "Dedicated support",
        "Custom integrations",
      ],
      stripePriceId: process.env.STRIPE_ENTERPRISE_PRICE_ID ?? "",
      popular: false,
    },
  ],
};

export type Plan = (typeof brand.plans)[number];
