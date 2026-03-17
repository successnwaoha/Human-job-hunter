import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Shield, Clock, Zap } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 md:py-28 bg-foreground text-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
          Save months. Find a better job. <span className="text-accent">Zero Stress.</span>
        </h2>
        <p className="text-lg text-background/70 mb-8 max-w-2xl mx-auto">
          Imagine waking up to interview invites instead of rejection emails. Apply to 400 vetted companies in 30 days
          without lifting a finger.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-[#1D4ED8] text-primary-foreground rounded-full px-8 py-6 text-lg"
          >
            <Link href="#pricing">
              Start Getting Interviews
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-background/60">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span>7-day refund policy</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Start in 24 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            <span>Real humans, no bots</span>
          </div>
        </div>
      </div>
    </section>
  )
}
