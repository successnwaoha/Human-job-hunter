"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ParticleBackground } from "@/components/particle-background";
import { Button } from "@/components/ui/button";
import { GoogleFormEmbed } from "@/components/google-form-embed";
import {
  CheckCircle2,
  FolderOpen,
  Mail,
  MessageCircle,
  User,
  Sparkles,
} from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Confetti from "react-confetti";
import { getPlanById, ADDON, AGENT_INFO, GOOGLE_FORMS } from "@/lib/config";

function SuccessContent() {
  const searchParams = useSearchParams();

  // Get plan info from URL params
  const planId = searchParams.get("plan") || "monthly";
  const hasAddon = searchParams.get("addon") === "true";
  const planName = searchParams.get("plan_name") || "Monthly";

  const planInfo = getPlanById(planId);

  const [step, setStep] = useState<"credentials" | "prepping" | "final">(
    "credentials"
  );
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const handleCredentialsAutoSubmit = () => {
    setStep("prepping");
    setTimeout(() => {
      setStep("final");
    }, 4000);
  };

  return (
    <>
      {step === "final" && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
        />
      )}

      <div className="relative z-10 pt-32 pb-20 max-w-4xl mx-auto px-4">
        {/* STEP 1: CREDENTIALS FORM */}
        {step === "credentials" && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>

              {/* Show purchased plan info */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="font-medium">
                  {planName} Plan{hasAddon ? ` + ${ADDON.name}` : ""}
                </span>
              </div>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Welcome aboard. Please upload your credentials below. <br />
                <span className="text-sm text-blue-500">
                  We will auto-detect when you finish.
                </span>
              </p>
            </div>

            <div className="bg-card border border-border rounded-3xl p-1 md:p-2 shadow-xl mb-8">
              <GoogleFormEmbed
                formUrl={GOOGLE_FORMS.credentials}
                onSubmit={handleCredentialsAutoSubmit}
              />
            </div>
          </div>
        )}

        {/* STEP 2: PREPPING ANIMATION */}
        {step === "prepping" && (
          <div className="flex flex-col items-center justify-center h-[50vh] text-center animate-in fade-in duration-500">
            <div className="relative w-32 h-32 mb-8">
              <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <User className="absolute inset-0 m-auto text-primary w-10 h-10 animate-pulse" />
            </div>
            <h2 className="text-3xl font-bold mb-2">
              Analyzing your profile...
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Matching you with the best industry-specific agent...
            </p>

            <div className="flex flex-col gap-2 text-sm text-muted-foreground/60">
              <span className="animate-pulse delay-100">
                Reading Resume... ✓
              </span>
              <span className="animate-pulse delay-700">
                Checking Portfolio... ✓
              </span>
              <span className="animate-pulse delay-1000">
                Allocating Agent...
              </span>
            </div>
          </div>
        )}

        {/* STEP 3: FINAL SUCCESS CARD */}
        {step === "final" && (
          <div className="animate-in zoom-in-95 duration-700">
            <div className="text-center mb-10">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                You are all set!
              </h1>
              <p className="text-xl text-muted-foreground">
                We've got everything we need to find your next job.
              </p>

              {/* Show plan summary */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 mt-4">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-medium">
                  {planName} Plan{hasAddon ? ` + ${ADDON.name}` : ""} - Active
                </span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-primary/20 rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>

              <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">
                <div>
                  <h3 className="text-2xl font-bold mb-4">
                    Your Application Agent
                  </h3>

                  <div className="flex items-center gap-4 mb-6 bg-white/50 p-4 rounded-2xl border border-white/60">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                      👩‍💻
                    </div>
                    <div>
                      <p className="font-bold text-lg text-slate-900">
                        {AGENT_INFO.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {AGENT_INFO.title}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-slate-700">
                      <MessageCircle className="w-5 h-5 text-green-500" />
                      <span>
                        WhatsApp: <strong>{AGENT_INFO.whatsapp}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Mail className="w-5 h-5 text-blue-500" />
                      <span>
                        Email: <strong>{AGENT_INFO.email}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
                    <h4 className="font-semibold text-blue-800 mb-2">
                      What happens next?
                    </h4>
                    <p className="text-sm text-blue-700 leading-relaxed">
                      {AGENT_INFO.name.split(" ")[0]} is currently reviewing your credentials. You will
                      receive an email shortly with a link to schedule your{" "}
                      <strong>Strategy Consultation Call</strong>.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                    <h4 className="font-semibold text-slate-800 mb-2">
                      Start Time
                    </h4>
                    <p className="text-sm text-slate-700">
                      Your applications will begin in exactly: <br />
                      <span className="text-2xl font-bold text-slate-900 mt-1 block">
                        24 Hours
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
              <Button
                size="lg"
                className="w-full sm:w-auto px-8 py-6 text-lg bg-[#25D366] hover:bg-[#128C7E] text-white shadow-lg shadow-green-500/20"
                asChild
              >
                <a
                  href={AGENT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-6 w-6" />
                  DM {AGENT_INFO.name.split(" ")[0]} on WhatsApp
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto px-8 py-6 text-lg border-2"
                asChild
              >
                <a
                  href={AGENT_INFO.resourcesLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FolderOpen className="mr-2 h-5 w-5" />
                  See Private Resources
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function SuccessPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <ParticleBackground />
      <Navbar />
      <Suspense
        fallback={
          <div className="h-screen w-full flex items-center justify-center">
            Loading...
          </div>
        }
      >
        <SuccessContent />
      </Suspense>
      <Footer />
    </main>
  );
}
