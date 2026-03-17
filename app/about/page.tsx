"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ParticleBackground } from "@/components/particle-background";
import { Button } from "@/components/ui/button";
import { Users, Code, Target, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <ParticleBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
            <Code className="w-4 h-4" />
            Built by Developers
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            We Hated Job Hunting. <br />
            <span className="text-blue-600">So We Fixed It.</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            HumanJobHunter was born from a simple frustration: Software Engineers
            spend more time filling out forms than writing code. We are a team
            of senior techs and recruiters who decided to automate the grunt
            work with real human expertise.
          </p>
        </div>
      </section>

      {/* Mission Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-card p-8 rounded-3xl border border-border shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Human-First Approach</h3>
            <p className="text-muted-foreground">
              AI applies to everything. Humans apply to the <i>right</i> things.
              Our team manually reviews every role to ensure it matches your
              stack and salary expectations.
            </p>
          </div>
          <div className="bg-card p-8 rounded-3xl border border-border shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Volume + Precision</h3>
            <p className="text-muted-foreground">
              Applying to 1 job takes you 20 minutes. We apply to 400 jobs a
              month for you. We play the numbers game so you can focus on the
              interview game.
            </p>
          </div>
          <div className="bg-card p-8 rounded-3xl border border-border shadow-sm">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Your Data, Protected</h3>
            <p className="text-muted-foreground">
              We treat your credentials with the same security standards we use
              for our own codebases. Your data is deleted upon request and never
              sold.
            </p>
          </div>
        </div>
      </section>

      {/* Story / CTA */}
      <section className="py-20 px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to stop searching?</h2>
        <div className="flex justify-center gap-4">
          <Button size="lg" className="rounded-full px-8" asChild>
            <Link href="/#pricing">View Plans</Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8"
            asChild
          >
            <Link href="mailto:support@humanjobhunter.com">Contact Us</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
