"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Lock, FileKey, EyeOff } from "lucide-react";

export default function DataSecurityPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Data & Security</h1>
          <p className="text-xl text-muted-foreground">
            How we handle your credentials with military-grade care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card p-6 rounded-3xl border border-border">
            <Lock className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Secure Storage</h3>
            <p className="text-muted-foreground">
              All documents (Resumes, Cover Letters) are stored in encrypted
              cloud storage (AWS S3) with restricted access. Only your assigned
              agent can view them during the application process.
            </p>
          </div>
          <div className="bg-card p-6 rounded-3xl border border-border">
            <FileKey className="w-8 h-8 text-green-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Login Credentials</h3>
            <p className="text-muted-foreground">
              If job portals require account creation, we use secure password
              managers. We do not store your personal email passwords; we
              recommend creating a dedicated email for job hunting.
            </p>
          </div>
        </div>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <h2>Our "Ghost" Protocol</h2>
          <p>
            We operate as your "Ghost Applicant." This means we act on your
            behalf, but we leave no trace of our internal tools on the
            employer's side.
          </p>
          <ul>
            <li>We use clean IPs to prevent flagging.</li>
            <li>
              We manually verify job links to avoid phishing scams targeting job
              seekers.
            </li>
            <li>
              We do not download or store sensitive personal data locally on
              agent devices.
            </li>
          </ul>
        </div>
      </div>
      <Footer />
    </main>
  );
}
