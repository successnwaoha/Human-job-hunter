"use client";

import { Star, Quote } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

//i.pravatar.cc/150?u=${Date.now()}
const randomUserImageMap = (index: number) =>
  `https://i.pravatar.cc/150?u=${Date.now() - index * 1000}`;

const testimonials = [
  {
    quote:
      "I had been quite lazy in job hunting, partly due to workloads. In the first week of using HumanJobHunter, I had 5 interviews at top companies.",
    author: "Michael Chen",
    role: "Senior Software Engineer",
    rating: 5,
  },
  {
    quote:
      "I never knew there were so many real job openings for Backend Engineers. I usually have to reschedule interviews cos they just keep coming.",
    author: "Sarah Thompson",
    role: "Backend Engineer",
    rating: 5,
  },
  {
    quote:
      "I wasn't landing interviews. A HumanJobHunter person helped me revamp my credentials to match positions in a way no AI could do.",
    author: "James Rodriguez",
    role: "Fullstack Engineer",
    rating: 5,
  },
  {
    quote:
      "All I have to do is check my email and join interviews everyday. It's literally that simple.",
    author: "Emily Park",
    role: "Frontend Engineer",
    rating: 5,
  },
];

const stats = [
  { value: "11K+", label: "Job applications sent" },
  { value: "700+", label: "Interview invitations" },
  { value: "3100+", label: "Hours saved" },
  { value: "96%", label: "Hired in 90 days" },
];

export function ResultsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="results" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-4">
            Our clients get results <span className="highlight">fast</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 md:gap-8 mb-16 max-w-3xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <p className="text-sm md:text-base text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[320px] md:w-[400px] snap-center"
              >
                <div className="bg-card rounded-3xl p-8 border border-border h-full card-hover">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-muted-foreground/30 mb-4" />
                  <p className="text-foreground leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex gap-4">
                    <Image
                      src={randomUserImageMap(index)}
                      alt="User"
                      width={48}
                      height={48}
                      className="rounded-full"
                    />

                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
