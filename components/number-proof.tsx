"use client";

import {
  Linkedin,
  Search,
  Globe,
  Bell,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import targetAnimation from "@/public/assets/target.json";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
// If you have your lottie player installed, uncomment imports below
// import { DotLottiePlayer } from '@dotlottie/react-player';
// import '@dotlottie/react-player/dist/index.css';

export function NumberProof() {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const start = 0;
          const end = 14; // Target number based on your sketch
          const duration = 1500;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic function for smooth landing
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
      id="number-proof"
      className="py-20 md:py-28 bg-white relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-4">
            Apply to <span className="highlight">400+</span> jobs
            <br />
            in 30 days
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real human experts, not bots. We negotiate the nuances.
          </p>
        </div>

        {/* The 3-Step Process */}
        <div className="relative flex flex-col md:flex-row justify-between items-center gap-12 md:gap-8 max-w-5xl mx-auto">
          {/* Connector Line (Desktop: Horizontal, Mobile: Vertical) */}
          <div className="hidden md:block absolute top-[80px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-slate-200 to-transparent -z-10" />
          <div className="md:hidden absolute top-[80px] bottom-[80px] left-1/2 w-0.5 bg-gradient-to-b from-transparent via-slate-200 to-transparent -z-10 transform -translate-x-1/2" />

          {/* ITEM 1: We Search Everywhere */}
          <div className="flex flex-col items-center group w-full md:w-1/3">
            <div className="relative w-40 h-40 rounded-full bg-white border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-center overflow-hidden transition-transform duration-500 hover:scale-105 hover:shadow-blue-500/10 hover:border-blue-200">
              {/* Scattered Logos */}
              <div className="absolute top-8 left-8 transform -rotate-12 text-blue-700 bg-blue-50 p-1.5 rounded-md">
                <Linkedin size={20} />
              </div>
              <div className="absolute bottom-8 right-9 transform rotate-12 text-orange-600 bg-orange-50 p-1.5 rounded-md">
                <Search size={20} /> {/* Represents Indeed/Search */}
              </div>
              <div className="absolute top-10 right-6 transform rotate-45 text-red-600 bg-red-50 p-1.5 rounded-md">
                <Globe size={18} /> {/* Represents Google/Web */}
              </div>
              <div className="absolute bottom-6 left-10 transform -rotate-6 text-slate-700 bg-slate-100 p-1.5 rounded-md">
                <span className="font-bold text-[10px]">X</span>{" "}
                {/* X / Twitter */}
              </div>

              {/* Center Text */}
              <span className="text-xs font-medium text-slate-400 mt-12">
                Target Sources
              </span>
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-xl font-bold text-slate-900">
                We Job Search Everywhere
              </h3>
              <p className="text-sm text-slate-500 mt-2">
                LinkedIn, Indeed, Google & more
              </p>
            </div>
          </div>

          {/* ITEM 2: 14+ Per Day */}
          <div className="flex flex-col items-center group w-full md:w-1/3">
            {/* Note: This circle has a pulsing effect to highlight volume */}
            <div className="relative w-40 h-40 rounded-full  bg-white shadow-[0_8px_30px_rgb(37,99,235,0.3)] flex items-center justify-center transition-transform duration-500 hover:scale-105">
              {/* Decorative Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-pulse" />

              <div className="text-center scale-160">
                <DotLottieReact src="assets/Target.lottie" loop autoplay />
              </div>
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-xl font-bold text-slate-900">
                14+ Job Applications / Day
              </h3>
              <p className="text-sm text-slate-500 mt-2">
                Consistent daily output
              </p>
            </div>
          </div>

          {/* ITEM 3: Tracking & Reminder */}
          <div className="flex flex-col items-center group w-full md:w-1/3">
            <div className="relative w-40 h-40 rounded-full bg-white border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-center transition-transform duration-500 hover:scale-105 hover:shadow-green-500/10 hover:border-green-200">
              {/* LOTTIE PLACEHOLDER */}
              {/* Replace the div below with your <DotLottiePlayer src="..." loop autoplay /> */}
              <div className="relative flex items-center justify-center w-full h-full">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  {/* Placeholder animated rings if Lottie isn't loaded */}
                  <div className="w-24 h-24 border-4 border-green-500 rounded-full animate-ping opacity-20"></div>
                </div>
                <Bell className="w-10 h-10 text-green-600 mb-2" />
                <div className="absolute top-10 right-10 bg-red-500 w-3 h-3 rounded-full border-2 border-white"></div>
                <div className="absolute bottom-10 left-8">
                  <CalendarCheck className="w-6 h-6 text-slate-400" />
                </div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-xl font-bold text-slate-900">
                Tracking & Reminders
              </h3>
              <p className="text-sm text-slate-500 mt-2">
                Never miss a job interview
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
