"use client";

import React from "react";
import {
  User,
  FileText,
  Mail,
  MessageCircle,
  Calendar,
  Briefcase,
  Microscope,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

export function RealJobs() {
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

  const contentItems = [
    {
      icon: <Calendar size={48} />,
      title: "Posted < 7 days ago",
      description:
        "Every job we apply for is posted within the last 7 days to ensure it's still relevant and active.",
    },
    {
      icon: <Briefcase size={48} />,
      title: "Match your experience",
      description:
        "Only roles that match your experience level and background are considered.",
    },
    {
      icon: <Microscope size={48} />,
      title: "No Job Agency Fluff",
      description:
        "We don't include any jobs that are listed by recruitment agencies or job posters.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 bg-muted/30"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-4">
            Every job applied for you is <br />
            <span className="highlight">real & relevant</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We mannually check every job opening before applying to the role for
            you. To verify authenthicity, relevance and date of posting.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {contentItems.map((item, index) => (
            <React.Fragment key={index}>
              <div
                className="relative rounded-3xl border p-6 flex flex-col justify-end"
                key={index}
              >
                <div className="mb-6">
                  <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    {item.title}
                  </h3>

                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>

              {index === 0 && (
                <div className="block lg:hidden relative rounded-3xl border overflow-hidden">
                  <img
                    src="/assets/human.gif"
                    alt="Real human expert applying for jobs"
                    className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105
              md:aspect-9/12
              "
                  />
                </div>
              )}

              {index === 1 && (
                <div className="hidden lg:block relative rounded-3xl border overflow-hidden">
                  <img
                    src="/assets/human.gif"
                    alt="Real human expert applying for jobs"
                    className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105
              md:aspect-9/12
              "
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
