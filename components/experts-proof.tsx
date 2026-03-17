"use client";

import {
  User,
  FileText,
  Mail,
  MessageCircle,
  Calendar,
  Check,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

export function ExpertsProof() {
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

  const features = [
    "Expert job hunters",
    "Tailored search for you",
    "No bots, no shortcuts.",
  ];

  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 bg-muted/30 relative overflow-hidden"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-4">
            Real human job hunters. <br />
            <span className="highlight">No Bots!</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real humans experts, not bots. We negotiate the nuances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column: The Human GIF */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50 aspect-square md:aspect-auto md:h-[500px] group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
            <img
              src="/assets/human.gif"
              alt="Real human expert applying for jobs"
              className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
            />
            {/* Optional Floating Badge overlay on the image */}
            <div className="absolute bottom-6 left-6 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-white/20">
              <span className="text-sm font-semibold text-blue-600 flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Active Applicant
              </span>
            </div>
          </div>

          {/* Right Column: The Feature Cards */}
          <div className="flex flex-col gap-5 justify-center">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group flex items-center gap-6 p-6 rounded-3xl bg-blue-500/6 border border-blue-500/10 hover:border-blue-500/20 hover:bg-blue-500/10 transition-all duration-300"
              >
                {/* Large Check Mark Container */}
                <div className="shrink-0 flex items-center justify-center w-14 h-14 rounded-full bg-blue-500/10 text-blue-600 group-hover:scale-110 transition-transform duration-300">
                  <Check className="w-8 h-8" strokeWidth={3} />
                </div>

                {/* Text */}
                <span className="text-xl md:text-2xl font-bold text-foreground/90 tracking-tight">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
