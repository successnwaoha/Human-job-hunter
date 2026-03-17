"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 pt-32 pb-20">
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-10">
          Your privacy is our priority.
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">
              1. Information We Collect
            </h2>
            <p className="text-muted-foreground">
              We collect information you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mt-2 space-y-2">
              <li>Personal identification (Name, Email, Phone Number).</li>
              <li>
                Professional credentials (Resumes, CVs, Portfolios, LinkedIn
                URLs).
              </li>
              <li>Job preferences (Salary, Location, Tech Stack).</li>
              <li>Payment information (processed securely via Stripe).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              2. How We Use Your Information
            </h2>
            <p className="text-muted-foreground">We use your data solely to:</p>
            <ul className="list-disc pl-6 text-muted-foreground mt-2 space-y-2">
              <li>Search for job openings that match your criteria.</li>
              <li>Fill out job applications on your behalf.</li>
              <li>Communicate with you regarding application status.</li>
              <li>Improve our service and website functionality.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Data Sharing</h2>
            <p className="text-muted-foreground">
              We <strong>never</strong> sell your data to third parties. We only
              share your information with potential employers as part of the job
              application process you authorized.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
