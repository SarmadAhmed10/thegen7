"use client"

import { useState } from "react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "What kind of AI solutions does TheGen7 build?",
    answer:
      "We build AI chatbots, workflow automation systems, AI agents, data pipelines, predictive analytics dashboards, document processing AI, RAG systems, and custom LLM integrations. If it involves AI and business, we do it.",
  },
  {
    question: "Which industries do you work with?",
    answer:
      "We work across SaaS, e-commerce, healthcare, fintech, legal, real estate, marketing, education, and manufacturing. Our AI solutions are tailored to each industry's unique challenges and regulations.",
  },
  {
    question: "How long does a typical AI integration take?",
    answer:
      "Simple chatbot or automation deployments take 2-4 weeks. Custom AI agent systems take 4-8 weeks. Enterprise-scale integrations with multiple workflows take 8-12 weeks. We always prioritize speed without compromising quality.",
  },
  {
    question: "Do I need to have existing data infrastructure?",
    answer:
      "Not necessarily. We can work with your existing data or help you set up the right infrastructure from scratch. We'll assess your data readiness during our free discovery call and recommend the best path forward.",
  },
  {
    question: "How do you ensure AI accuracy and reliability?",
    answer:
      "We use rigorous testing frameworks, prompt engineering best practices, human-in-the-loop validation, and continuous monitoring. Every AI system we deploy includes built-in guardrails and fallback mechanisms.",
  },
  {
    question: "What does post-launch support look like?",
    answer:
      "We provide ongoing monitoring, performance optimization, model fine-tuning, and iterative improvements. AI systems get better over time, and we ensure yours keeps improving. We treat every engagement as a long-term partnership.",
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
