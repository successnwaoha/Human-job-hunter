"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 pt-32 pb-20">
        <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
        <p className="text-muted-foreground mb-10">Last updated: January 2025</p>

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using HumanJobHunter ("the Service"), you agree to comply with these Terms of Service. If you do not agree, you must not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
            <p className="text-muted-foreground">
              HumanJobHunter provides a manual job application service. We assign human agents to search for and apply to job openings on your behalf using the credentials and criteria you provide. We do not guarantee employment, interviews, or specific outcomes, as hiring decisions are solely up to third-party employers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. User Responsibilities</h2>
            <p className="text-muted-foreground">
              You agree to provide accurate, up-to-date, and truthful information regarding your experience and qualifications. You authorize HumanJobHunter agents to represent you solely for the purpose of job applications.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Payment & Cancellation</h2>
            <p className="text-muted-foreground">
              Services are billed on a subscription basis (Monthly or Quarterly). You may cancel your subscription at any time. Cancellations will prevent future billing, but services will continue until the end of the current billing cycle.
            </p>
          </section>
          
           <section>
            <h2 className="text-2xl font-semibold mb-4">5. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              HumanJobHunter is not liable for any direct, indirect, incidental, or consequential damages resulting from the use of our service, including but not limited to loss of data, missed opportunities, or rejection by employers.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}