"use client"

import { useState } from "react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "What services does TheGen7 offer?",
    answer:
      "We offer end-to-end digital services including branding, web design, UI/UX design, development, marketing strategy, product launches, and ongoing support. We're a full-service digital agency.",
  },
  {
    question: "What types of clients do you work with?",
    answer:
      "We work with startups, scaleups, and established brands across technology, e-commerce, finance, real estate, and many other industries. If you have an ambitious vision, we want to hear about it.",
  },
  {
    question: "What does your process look like?",
    answer:
      "Our process has four phases: Discovery & Strategy, Design & Development, Testing & Refinement, and Launch & Support. We work closely with you at every stage to ensure the final product exceeds expectations.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Websites typically take 6-10 weeks. Full rebrands take 8-12 weeks. Sprint projects are completed in 2 weeks. Timelines vary based on scope, but we always prioritize quality over speed.",
  },
  {
    question: "How does your pricing work?",
    answer:
      "We offer three pricing models: a Starter monthly retainer ($6,000/mo), a Professional monthly retainer ($15,000/mo), and a one-time Sprint package ($10,000). Each includes different levels of support and output.",
  },
  {
    question: "Do you provide post-launch support?",
    answer:
      "Absolutely. We provide ongoing maintenance, analytics monitoring, performance optimization, and iterative improvements. We treat every project as a long-term partnership, not a one-off transaction.",
  },
]

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ScrollReveal delay={index * 0.05}>
      <div className="border-b border-black/10">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full py-6 text-left group"
        >
          <span className="text-lg font-semibold text-black group-hover:text-brand transition-colors pr-8">
            {faq.question}
          </span>
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-brand/10 transition-colors">
            {isOpen ? (
              <Minus size={16} className="text-brand" />
            ) : (
              <Plus size={16} className="text-black/40" />
            )}
          </span>
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="pb-6 text-black/50 leading-relaxed max-w-2xl">
                {faq.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ScrollReveal>
  )
}

export function FAQ() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
              FAQ
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-black tracking-tight">
              Common <span className="text-brand">questions</span>
            </h2>
          </div>
        </ScrollReveal>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
