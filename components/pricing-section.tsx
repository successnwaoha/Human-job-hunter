"use client";

// components/pricing-section.tsx
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PLANS, ADDON } from "@/lib/config";

export function PricingSection() {
  const [includeAddon, setIncludeAddon] = useState(false);

  return (
    <section id="pricing" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-4">
            Find and land your next role <span className="highlight">fast</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Let experts apply to 20 jobs a day for you, aligned with your
            experience.
          </p>

          <div className="flex gap-8 justify-center">
            <p className="text-sm text-muted-foreground mt-4">
              7 day refund policy
            </p>

            <p className="text-lg text-muted-foreground mt-3 ">&nbsp;|&nbsp;</p>
            <p className="text-sm text-muted-foreground mt-4">
              {" "}
              &middot;24 hour start time
            </p>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto mb-12">
          {PLANS.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-3xl p-8 md:p-10 border-2 ${
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/10"
                  : "border-border"
              } card-hover`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    <Sparkles className="h-4 w-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl md:text-5xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    {plan.originalPrice}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.period}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={`w-full rounded-full py-6 ${
                  plan.popular
                    ? "bg-primary hover:bg-[#1D4ED8] text-primary-foreground"
                    : "bg-foreground hover:bg-foreground/90 text-background"
                }`}
              >
                <Link href={`/checkout?plan=${plan.id}&addon=${includeAddon}`}>
                  Start Getting Interviews
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Add-on */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-3xl p-6 md:p-8 border border-border">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h4 className="text-lg font-bold text-foreground">
                  {ADDON.name}
                </h4>
                <p className="text-2xl font-bold text-primary">{ADDON.price}</p>
              </div>
              <Button
                variant="outline"
                className="rounded-full bg-transparent"
                onClick={() => setIncludeAddon(!includeAddon)}
              >
                {includeAddon ? "Added ✓" : "Add to Plan"}
              </Button>
            </div>
            <ul className="space-y-2">
              {ADDON.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <Check className="h-4 w-4 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
