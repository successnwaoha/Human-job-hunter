// lib/config.ts
// Centralized configuration for pricing, plans, and payment links

const IS_PRODUCTION = process.env.NODE_ENV === "production";

// Production Stripe Links
const STRIPE_LINKS_PROD = {
  monthly: "https://buy.stripe.com/14A14mfyYbdR0YY1lv67S00",
  monthly_plus_addon: "https://buy.stripe.com/aFafZg4Uk81Fazy9S167S03",
  quarterly: "https://buy.stripe.com/bJeaEW3Qgeq3azyggp67S01",
  quarterly_plus_addon: "https://buy.stripe.com/3cI14mcmM2Hl5fe7JT67S02",
} as const;

// Test Stripe Links (for development)
const STRIPE_LINKS_TEST = {
  monthly: "https://buy.stripe.com/test_bJe7sNcvv3S22331G31ck00",
  monthly_plus_addon: "https://buy.stripe.com/test_bJe9AV533gEO9vvdoL1ck01",
  quarterly: "https://buy.stripe.com/test_5kQ14p7bb74ebDD84r1ck02",
  quarterly_plus_addon: "https://buy.stripe.com/test_9B6aEZ0MN88i4bb70n1ck03",
} as const;

// Use production links in prod, test links in dev
export const STRIPE_LINKS = IS_PRODUCTION ? STRIPE_LINKS_PROD : STRIPE_LINKS_TEST;

export type PlanId = "monthly" | "quarterly";

export interface Plan {
  id: PlanId;
  name: string;
  price: string;
  originalPrice: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    price: "$99",
    originalPrice: "$499",
    period: "per month",
    description: "Most Flexible",
    features: [
      "14+ real aligned applications everyday",
      "400+ job applications in one month",
      "1 Human Job Search Virtual Assistant",
      "Expert CV & Credentials Review",
      "Get Consultation Call",
      "Conversion Rate Review (every 7 days)",
      "Interview Follow-ups",
      "Tailored Cover Letter for each application",
      "Free LinkedIn Recommendations",
      'Free "Tell Me About Yourself" Note',
      "Our Rule Book for Landing Roles",
    ],
    popular: false,
  },
  {
    id: "quarterly",
    name: "Quarterly",
    price: "$199",
    originalPrice: "$1499",
    period: "for 3 months",
    description: "Best Value - Save 38%",
    features: [
      "Everything in Monthly Plan",
      "1 month FREE",
      "Priority Support",
      "Advanced Analytics",
      "Exclusive Job Leads",
    ],
    popular: true,
  },
];

export const ADDON = {
  id: "cv_revamp",
  name: "CV & Credentials Setup",
  price: "$25",
  upsellPrice: "$19",
  features: [
    "Get Different CVs for Different Roles",
    "Portfolio Website Setup + FREE Domain",
  ],
} as const;

// Helper function to get plan by ID
export function getPlanById(planId: string): Plan | undefined {
  return PLANS.find((plan) => plan.id === planId);
}

// Helper function to get Stripe payment link
export function getStripeLink(planId: string, includeAddon: boolean): string {
  if (planId === "monthly") {
    return includeAddon
      ? STRIPE_LINKS.monthly_plus_addon
      : STRIPE_LINKS.monthly;
  }
  return includeAddon
    ? STRIPE_LINKS.quarterly_plus_addon
    : STRIPE_LINKS.quarterly;
}

// Google Form URLs
export const GOOGLE_FORMS = {
  preferences:
    "https://docs.google.com/forms/d/e/1FAIpQLSf-default-form/viewform?embedded=true",
  credentials:
    "https://docs.google.com/forms/d/e/1FAIpQLSeyPZ7t5PNJxZMBZd6jCWvDqg3RwLqzT1UemPW1ubwPGidpnQ/viewform?embedded=true",
} as const;

// Contact info for success page
export const AGENT_INFO = {
  name: "Sarah Jenkins",
  title: "Senior Tech Recruiter",
  whatsapp: "+1 (555) 012-3456",
  whatsappLink: "https://wa.me/15550123456",
  email: "sarah.j@humanjobhunter.com",
  resourcesLink: "https://drive.google.com/drive/u/0/my-drive",
} as const;
