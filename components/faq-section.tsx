"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How many job applications would I get?",
    answer:
      "We apply to 20+ real, aligned job openings for you every single day. That's over 400 applications per month, all tailored to your experience and career goals.",
  },
  {
    question: "Do you use bots to find jobs?",
    answer:
      "No, never. We use 100% real human experts who manually search, tailor, and apply to each position. Our team understands the nuances that bots miss.",
  },
  {
    question: "Are the jobs you find and apply for authentic?",
    answer:
      "Yes, we only apply to real, verified job openings from legitimate companies. We never waste your time with fake listings or spam.",
  },
  {
    question: "Can you help me with my CV and other credentials?",
    answer:
      "We offer CV revamp services as part of our add-on package. We'll create different versions of your CV tailored for different roles, plus set up your portfolio website with a free domain.",
  },
  {
    question: "Can I apply for different job roles?",
    answer:
      "Yes! Whether you're a Frontend, Backend, Fullstack, DevOps, Mobile, or Web3 Engineer, we customize our search to match your specific skills and career aspirations.",
  },
  {
    question: "How do I contact a support person?",
    answer:
      "You'll have a dedicated contact person available via WhatsApp and Email. We're responsive and here to help with any questions or adjustments to your job search strategy.",
  },
  {
    question: "Is there a way for me to track my applications?",
    answer:
      "Yes! You'll receive regular email updates about the roles we've applied to on your behalf. We also provide weekly conversion rate reviews to optimize your applications.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-4">
            All your questions, <span className="highlight">answered</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card rounded-2xl border border-border px-6 data-[state=open]:shadow-lg transition-shadow"
            >
              <AccordionTrigger className="text-left text-foreground font-semibold hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
