"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ParticleBackground } from "@/components/particle-background";
import { Button } from "@/components/ui/button";
import { DollarSign, Share2, UserPlus } from "lucide-react";
import Link from "next/link";

export default function ReferralPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <ParticleBackground />
      <Navbar />

      <section className="relative pt-32 pb-20 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Earn <span className="text-green-600">$20</span> For Every Friend
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Know other developers struggling with job hunting? Help them land a
          job and get paid for it.
        </p>

        <Button
          size="lg"
          className="rounded-full px-10 py-6 text-lg shadow-xl shadow-green-500/20"
          asChild
        >
          <Link href="mailto:support@humanjobhunter.com?subject=Join%20Affiliate%20Program">
            Join Affiliate Program
          </Link>
        </Button>
      </section>

      {/* Steps */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white border border-border rounded-full flex items-center justify-center text-foreground shadow-sm mb-4">
                <UserPlus className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">1. Get your Code</h3>
              <p className="text-muted-foreground">
                Sign up as an affiliate and receive a unique tracking link or
                discount code.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white border border-border rounded-full flex items-center justify-center text-foreground shadow-sm mb-4">
                <Share2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">2. Share with Devs</h3>
              <p className="text-muted-foreground">
                Share your link in tech communities, LinkedIn, or with friends.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 border border-green-200 rounded-full flex items-center justify-center text-green-600 shadow-sm mb-4">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">3. Get Paid</h3>
              <p className="text-muted-foreground">
                You receive a $20 payout for every user who subscribes to a
                Monthly or Quarterly plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Mini */}
      <section className="py-20 px-4 max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold mb-6">Affiliate FAQ</h3>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-lg">When do I get paid?</h4>
            <p className="text-muted-foreground">
              Payouts are processed monthly via PayPal or Stripe Transfer once
              the referred user completes their 7-day refund period.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Is there a limit?</h4>
            <p className="text-muted-foreground">
              No limits! Refer 100 developers, earn $2,000.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
