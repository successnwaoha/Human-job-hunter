"use client";

import { Mail, ArrowRight } from "lucide-react";

interface AnimatedInboxPreviewProps {
  mounted: boolean;
}

function AnimatedInboxPreview({ mounted }: AnimatedInboxPreviewProps) {
  return (
    <div
      className={`mt-12 md:mt-16 relative transition-all duration-1000 delay-500 ${
        mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
        <div className="bg-card rounded-2xl border border-border shadow-2xl p-4 md:p-6 overflow-hidden">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
            <Mail className="h-5 w-5 text-primary" />
            <span className="font-medium text-foreground">Inbox</span>
            <span className="ml-auto bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              5 new
            </span>
          </div>
          <div className="space-y-3">
            {[
              {
                company: "Stripe",
                subject: "Invitation to Interview - Senior Frontend Engineer",
              },
              {
                company: "Netflix",
                subject: "Next Steps - Software Engineer Role",
              },
              {
                company: "Shopify",
                subject: "Interview Availability Request",
              },
              {
                company: "Google",
                subject: "Your Application - Engineering Position",
              },
              {
                company: "Amazon",
                subject: "We'd like to speak with you",
              },
            ].map((email, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-lg bg-muted/50 transition-all duration-500 ${
                  mounted
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-4"
                }`}
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">
                    {email.company[0]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {email.company}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {email.subject}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">now</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimatedInboxPreview;
