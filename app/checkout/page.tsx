"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ParticleBackground } from "@/components/particle-background";
import { GoogleFormEmbed } from "@/components/google-form-embed";
import { Button } from "@/components/ui/button";
import { Check, Star, Loader2 } from "lucide-react";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { getStripeLink, getPlanById, ADDON } from "@/lib/config";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const plan = searchParams.get("plan") || "monthly";
  const initialHasAddon = searchParams.get("addon") === "true";
  const planInfo = getPlanById(plan);

  const [hasAddon, setHasAddon] = useState(initialHasAddon);
  const [showUpsell, setShowUpsell] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setHasAddon(searchParams.get("addon") === "true");
  }, [searchParams]);

  const proceedToPayment = (withAddon: boolean) => {
    setIsProcessing(true);
    setStatusMessage("Redirecting to secure payment...");

    // Build success URL with plan info
    const successParams = new URLSearchParams({
      plan: plan,
      addon: withAddon.toString(),
      plan_name: planInfo?.name || plan,
    });

    // Get stripe link with success_url parameter
    const stripeLink = getStripeLink(plan, withAddon);
    const successUrl = `${window.location.origin}/success?${successParams.toString()}`;

    // Append success_url to stripe link (Stripe Payment Links support this)
    const finalLink = `${stripeLink}?success_url=${encodeURIComponent(successUrl)}`;

    // Redirect to Stripe
    setTimeout(() => {
      window.location.href = finalLink;
    }, 1500);
  };

  // --- AUTO-DETECT HANDLER ---
  const handleFormAutoSubmit = () => {
    setIsProcessing(true);
    setStatusMessage("Form received! Analyzing preferences...");

    // Add a small delay so they see the "received" state before the modal pops up
    setTimeout(() => {
      // If they already selected the addon in the previous screen, skip the upsell
      if (hasAddon) {
        proceedToPayment(true);
      } else {
        setIsProcessing(false); // Stop loading to show modal
        setShowUpsell(true);
      }
    }, 1500);
  };

  return (
    <div className="relative z-10 py-32 max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Step 1: Tell us about your preferences
        </h1>
        <p className="text-xl text-muted-foreground">
          Fill out the form below. We will{" "}
          <span className="text-blue-600 font-bold">automatically detect</span>{" "}
          when you submit.
        </p>
      </div>

      <div className="bg-card border border-border rounded-3xl p-1 md:p-2 shadow-2xl mb-8 relative overflow-hidden">
        {/* OVERLAY WHEN PROCESSING */}
        {isProcessing && (
          <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-300">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
            <h3 className="text-2xl font-bold text-slate-800">
              {statusMessage}
            </h3>
          </div>
        )}

        <GoogleFormEmbed onSubmit={handleFormAutoSubmit} />
      </div>

      {/* Fallback just in case detection fails (Good UX practice) */}
      <div className="text-center">
        <button
          onClick={handleFormAutoSubmit}
          className="text-sm text-slate-400 hover:text-slate-600 underline"
        >
          Stuck? Click here if you've already submitted.
        </button>
      </div>

      {/* UPSELL MODAL */}
      <Dialog open={showUpsell} onOpenChange={setShowUpsell}>
        <DialogContent className="sm:max-w-2xl p-0 overflow-hidden border-2 border-primary/20 rounded-3xl">
          <div className="bg-primary/5 p-6 md:p-8 text-center border-b border-border">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <DialogTitle className="text-2xl md:text-3xl font-bold mb-2">
              Wait! Boost your chances for just $19?
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground">
              Most users who add the{" "}
              <span className="font-semibold text-foreground">
                CV Revamp & Portfolio
              </span>{" "}
              see a 40% higher response rate.
            </DialogDescription>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3 items-start">
                <div className="mt-1 bg-green-100 p-1 rounded-full">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">
                    Multi-Role CVs
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Different resumes tailored for specific job titles.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="mt-1 bg-green-100 p-1 rounded-full">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">
                    Portfolio Website
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Professional showcase + FREE Domain included.
                  </p>
                </div>
              </div>
            </div>

            <DialogFooter className="flex-col sm:flex-col gap-3 mt-6">
              <Button
                size="lg"
                className="w-full text-lg py-6 bg-primary hover:bg-primary/90"
                onClick={() => proceedToPayment(true)}
              >
                Yes! Add for $19 and Continue
              </Button>
              <Button
                variant="ghost"
                className="w-full text-muted-foreground hover:text-foreground"
                onClick={() => proceedToPayment(false)}
              >
                No thanks, I'll stick to my current plan
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function CheckoutPage() {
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
        <CheckoutContent />
      </Suspense>
      <Footer />
    </main>
  );
}
