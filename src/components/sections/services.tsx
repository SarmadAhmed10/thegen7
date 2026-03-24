"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Marquee } from "@/components/ui/marquee"
import { motion } from "framer-motion"

const expertise = [
  "AI Chatbots",
  "Workflow Automation",
  "LLM Integration",
  "Data Pipelines",
  "AI Agents",
  "Voice AI",
  "Computer Vision",
  "NLP Solutions",
  "RAG Systems",
]

const industries = [
  "SaaS & Technology",
  "E-commerce & Retail",
  "Healthcare",
  "Finance & Fintech",
  "Real Estate",
  "Legal & Compliance",
  "Marketing & AdTech",
  "Education",
  "Manufacturing",
]

const tools = [
  "OpenAI / GPT-4",
  "Claude / Anthropic",
  "LangChain",
  "Hugging Face",
  "Make / Zapier",
  "n8n",
  "Pinecone / Weaviate",
  "AWS / GCP / Azure",
]

export function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
            Our Services
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight mb-20">
            What we <span className="text-brand">do best</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Expertise */}
          <ScrollReveal>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-black/30 mb-8">
              AI Expertise
            </h3>
            <div className="space-y-4">
              {expertise.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ x: 8 }}
                  className="text-xl font-medium text-black/70 hover:text-brand cursor-pointer transition-colors"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          {/* Industries */}
          <ScrollReveal delay={0.15}>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-black/30 mb-8">
              Industries We Serve
            </h3>
            <div className="space-y-4">
              {industries.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ x: 8 }}
                  className="text-xl font-medium text-black/70 hover:text-brand cursor-pointer transition-colors"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          {/* Tech Stack */}
          <ScrollReveal delay={0.3}>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-black/30 mb-8">
              Tech Stack
            </h3>
            <div className="space-y-4">
              {tools.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ x: 8 }}
                  className="text-xl font-medium text-black/70 hover:text-brand cursor-pointer transition-colors"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Marquee */}
        <ScrollReveal>
          <div className="mt-24 border-t border-b border-black/10 py-8">
            <Marquee duration={30} pauseOnHover fade fadeAmount={5}>
              <span className="text-6xl md:text-8xl font-bold text-black/[0.04] mx-8 tracking-tighter whitespace-nowrap">AI Chatbots</span>
              <span className="text-6xl md:text-8xl font-bold text-black/[0.04] mx-8 tracking-tighter whitespace-nowrap">Workflow Automation</span>
              <span className="text-6xl md:text-8xl font-bold text-black/[0.04] mx-8 tracking-tighter whitespace-nowrap">LLM Integration</span>
              <span className="text-6xl md:text-8xl font-bold text-black/[0.04] mx-8 tracking-tighter whitespace-nowrap">AI Agents</span>
              <span className="text-6xl md:text-8xl font-bold text-black/[0.04] mx-8 tracking-tighter whitespace-nowrap">Data Pipelines</span>
              <span className="text-6xl md:text-8xl font-bold text-black/[0.04] mx-8 tracking-tighter whitespace-nowrap">Voice AI</span>
              <span className="text-6xl md:text-8xl font-bold text-black/[0.04] mx-8 tracking-tighter whitespace-nowrap">RAG Systems</span>
            </Marquee>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
