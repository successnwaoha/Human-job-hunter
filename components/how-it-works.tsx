"use client";

import { User, FileText, Mail, MessageCircle, Calendar } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export function HowItWorks() {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const start = 0;
          const end = 400;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * end));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 bg-muted/30"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-4">
            Your Personal <span className="highlight">Career Agent</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real humans, not bots. We negotiate the nuances.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Large Card - The Human */}
          <div className="md:col-span-2 bg-card rounded-3xl p-8 md:p-10 border border-border card-hover">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                <User className="h-10 w-10 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Real Human Experts
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our ghost applicants are tech professionals and handpicked
                  experts in job hunting and recruiting. They understand the
                  nuances of your experience and tailor every application
                  specifically for you.
                </p>
              </div>
            </div>
          </div>

          {/* Small Card - The Volume */}
          <div className="bg-card rounded-3xl p-8 border border-border card-hover flex flex-col items-center justify-center text-center">
            <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
              {count}+
            </div>
            <p className="text-muted-foreground font-medium">
              Monthly Applications
            </p>
          </div>

          {/* Small Card - The Tool */}
          <div className="bg-card rounded-3xl p-8 border border-border card-hover flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-4">
              <FileText className="h-8 w-8 text-accent-foreground" />
            </div>
            <p className="text-foreground font-semibold">CV Revamp Included</p>
          </div>

          {/* Large Card - The Result */}
          <div className="md:col-span-2 bg-card rounded-3xl p-8 md:p-10 border border-border card-hover overflow-hidden">
            <h3 className="text-xl font-bold text-foreground mb-6">
              What Your Inbox Looks Like
            </h3>
            <div className="space-y-3">
              {[
                { icon: Mail, text: "Invitation to Interview - Frontend Role" },
                { icon: Calendar, text: "Next Steps - Schedule Your Call" },
                {
                  icon: MessageCircle,
                  text: "We'd Love to Chat - Backend Position",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Full Width - How It Works Steps */}
          <div className="md:col-span-3 bg-primary text-primary-foreground rounded-3xl px-8 pt-8 md:px-10 md:pt-10">
            <h3 className="text-2xl lg:text-3xl font-bold mb-8 text-center">
              3 Simple Steps to A New Job
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Subscribe",
                  description: "Choose a plan that fits your job search goals",
                },
                {
                  step: "02",
                  title: "Send Credentials",
                  description: "Share your resume via WhatsApp or Email",
                },
                {
                  step: "03",
                  title: "Get Interviews",
                  description: "We apply daily, you just show up to interviews",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="text-center py-8 px-8 rounded-t-3xl bg-white/10"
                >
                  <div className="text-4xl font-bold text-primary-foreground/30 mb-4">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
                  <p className="text-primary-foreground/80 text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
