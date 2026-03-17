"use client";

import { Check, X } from "lucide-react";

export function ProblemSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-4">
            Why are you still applying{" "}
            <span className="highlight">manually?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* The Old Way */}
          <div className="bg-muted/50 rounded-3xl p-8 md:p-10 border border-border">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-sm font-medium mb-6">
              <X className="h-4 w-4" />
              The Old Way
            </div>
            <ul className="space-y-4">
              {[
                "10 hours/week wasted on forms",
                "Ghosted by 90% of companies",
                "Generic resume gets ignored",
                "Repetitive form-filling causes burnout",
                "Applying to hundreds, hearing nothing back",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center mt-0.5">
                    <X className="h-4 w-4 text-destructive" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* The HumanJobHunter Way */}
          <div className="bg-card rounded-3xl p-8 md:p-10 border-2 border-primary shadow-lg shadow-primary/10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Check className="h-4 w-4" />
              The HumanJobHunter Way
            </div>
            <ul className="space-y-4">
              {[
                "0 hours wasted. We do the work.",
                "400 Applications/month. Massive volume.",
                "Tailored Credentials. Higher conversion.",
                "Only check emails, join interviews",
                "Real humans working for your dream job",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
