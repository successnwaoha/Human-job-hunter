"use client";

import { useEffect, useState } from "react";

const companies = [
  "Netflix",
  "Google",
  "Amazon",
  "Shopify",
  "Stripe",
  "Meta",
  "Microsoft",
  "Apple",
];

export function SocialProof() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="py-12 border-y border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p
          className={`text-center text-sm text-muted-foreground mb-8 transition-all duration-700 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          Our clients are interviewing at:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {companies.map((company, index) => (
            <div
              key={company}
              className={`text-xl md:text-2xl font-bold text-foreground/30 hover:text-foreground/50 transition-all duration-500 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2"
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
