"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CheckCircle2 } from "lucide-react";

export default function RefundPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 pt-32 pb-20">
        <h1 className="text-4xl font-bold mb-6">Refund Policy</h1>
        
        <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl mb-10">
            <h3 className="flex items-center gap-2 text-xl font-bold text-blue-800 mb-2">
                <CheckCircle2 className="w-6 h-6" />
                7-Day Money-Back Guarantee
            </h3>
            <p className="text-blue-700">
                We are confident in our service. If you are not satisfied with the quality of our applications within the first 7 days, we will refund your payment in full.
            </p>
        </div>

        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Eligibility for Refund</h2>
            <p>To be eligible for a refund, you must:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Request the refund within 7 calendar days of your initial purchase.</li>
                <li>Submit your request via email to our support team.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Non-Refundable Items</h2>
            <p>
                The optional "CV Revamp & Portfolio Website" add-on ($19) is a service that involves immediate manual labor and setup costs. Therefore, this specific add-on fee is non-refundable once the work has commenced.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Processing Time</h2>
            <p>
                Refunds are processed within 5-10 business days and will be credited back to your original method of payment (Stripe).
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}